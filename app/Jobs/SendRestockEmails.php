<?php

namespace App\Jobs;

use App\Mail\ProductRestocked;
use App\Models\Product;
use App\Models\RestockRequest;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

/**
 * Tells everyone waiting on a product that it's available again.
 *
 * Dispatched with dispatchAfterResponse() so the admin never waits on SMTP,
 * and the hosting doesn't need a queue worker. Admin → Restock Alerts calls
 * sendBatch() directly to report the result.
 */
class SendRestockEmails
{
    use Dispatchable;

    private const BATCH_SIZE = 100;

    public function __construct(public Product $product) {}

    public function handle(): void
    {
        $afterId = 0;

        do {
            $afterId = $this->sendBatch($afterId, self::BATCH_SIZE)['next_after_id'];
        } while ($afterId !== null);
    }

    /**
     * Emails the next waiting shoppers, in id order.
     *
     * @return array{sent: int, failed: int, next_after_id: ?int} next_after_id is null once everyone was tried
     */
    public function sendBatch(int $afterId, int $limit): array
    {
        $requests = RestockRequest::where('product_id', $this->product->id)
            ->waiting()
            ->where('id', '>', $afterId)
            ->orderBy('id')
            ->limit($limit)
            ->get();

        $sent = 0;
        $failed = 0;

        foreach ($requests as $request) {
            match ($this->send($request)) {
                true => $sent++,
                false => $failed++,
                null => null,
            };
        }

        return [
            'sent' => $sent,
            'failed' => $failed,
            'next_after_id' => $requests->count() === $limit ? $requests->last()->id : null,
        ];
    }

    /**
     * Claims the request before sending, so a manual and an automatic send at the same
     * moment can't email a shopper twice. A failed email is logged, goes back to waiting
     * and never stops the remaining ones.
     *
     * @return ?bool null when another send already took this request
     */
    private function send(RestockRequest $request): ?bool
    {
        if (! RestockRequest::whereKey($request->id)->waiting()->update(['notified_at' => now()])) {
            return null;
        }

        try {
            Mail::to($request->email)->send(new ProductRestocked($this->product));

            return true;
        } catch (Throwable $exception) {
            RestockRequest::whereKey($request->id)->update(['notified_at' => null]);
            Log::error('Restock email failed', [
                'product_id' => $this->product->id,
                'recipient' => $request->email,
                'error' => $exception->getMessage(),
            ]);

            return false;
        }
    }
}

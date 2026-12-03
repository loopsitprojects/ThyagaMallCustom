<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Jobs\SendRestockEmails;
use App\Mail\ProductRestocked;
use App\Models\ActivityLog;
use App\Models\Product;
use App\Models\RestockRequest;
use App\Services\RestockAlertSettings;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Admin → Restock Alerts: the emails shoppers left on out-of-stock products, grouped by product.
 */
class AdminRestockRequestController extends Controller
{
    private const PRODUCTS_PER_PAGE = 15;

    /** Small enough for one request to finish on shared hosting; the page asks for the next batch. */
    private const EMAILS_PER_REQUEST = 10;

    public function __construct(private readonly RestockAlertSettings $settings) {}

    public function index(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'nullable|in:waiting,ready,notified',
            'search' => 'nullable|string|max:255',
        ]);

        $status = $validated['status'] ?? null;
        $search = $validated['search'] ?? null;

        $matchingStatus = function ($query) use ($status) {
            return $query
                ->when(in_array($status, ['waiting', 'ready'], true), fn ($q) => $q->whereNull('notified_at'))
                ->when($status === 'notified', fn ($q) => $q->whereNotNull('notified_at'));
        };

        $products = Product::query()
            ->whereHas('restockRequests', $matchingStatus)
            ->when($status === 'ready', $this->available(...))
            ->when($search, fn ($query) => $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('sku', 'like', "%{$search}%")
                    ->orWhereHas('restockRequests', fn ($r) => $r->where('email', 'like', "%{$search}%"));
            }))
            ->with(['images', 'restockRequests' => fn ($query) => $matchingStatus($query)->latest()->orderByDesc('id')])
            ->withCount(['restockRequests as waiting_count' => fn ($query) => $query->waiting()])
            ->withMax('restockRequests', 'created_at')
            ->orderByDesc('restock_requests_max_created_at')
            ->orderByDesc('id')
            ->paginate(self::PRODUCTS_PER_PAGE);

        return response()->json([
            'success' => true,
            'data' => $products->items(),
            'auto_send' => $this->settings->autoSend(),
            'stats' => [
                'waiting' => RestockRequest::waiting()->count(),
                'ready' => RestockRequest::waiting()->whereHas('product', $this->available(...))->count(),
                'notified' => RestockRequest::whereNotNull('notified_at')->count(),
            ],
            'pagination' => [
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
                'per_page' => $products->perPage(),
                'total' => $products->total(),
            ],
        ]);
    }

    public function updateSettings(Request $request): JsonResponse
    {
        $autoSend = $request->validate(['auto_send' => 'required|boolean'])['auto_send'];
        $this->settings->setAutoSend((bool) $autoSend);

        $state = $autoSend ? 'on' : 'off';
        ActivityLog::record('UPDATE_RESTOCK_SETTINGS', "Turned automatic restock emails {$state}", 'SiteSetting', null, $request->user(), $request);

        return response()->json([
            'success' => true,
            'message' => "Automatic restock emails are {$state}",
            'auto_send' => (bool) $autoSend,
        ]);
    }

    /**
     * The email exactly as shoppers will get it, and who it goes to.
     */
    public function preview(Product $product): JsonResponse
    {
        $mail = new ProductRestocked($product);

        return response()->json([
            'success' => true,
            'data' => [
                'subject' => $mail->envelope()->subject,
                'html' => $mail->render(),
                'recipients' => $product->restockRequests()->waiting()->orderBy('id')->pluck('email'),
            ],
        ]);
    }

    /**
     * Sends one batch; the caller repeats with next_after_id until it is null.
     */
    public function send(Request $request, Product $product): JsonResponse
    {
        $afterId = (int) ($request->validate(['after_id' => 'nullable|integer|min:0'])['after_id'] ?? 0);

        if (! $product->isAvailable()) {
            return response()->json([
                'success' => false,
                'message' => 'This product is out of stock or hidden, so the email was not sent.',
            ], 422);
        }

        $result = (new SendRestockEmails($product))->sendBatch($afterId, self::EMAILS_PER_REQUEST);

        if ($result['sent'] > 0) {
            ActivityLog::record('SEND_RESTOCK_EMAILS', "Sent {$result['sent']} restock email(s) for '{$product->name}'", 'Product', $product->id, $request->user(), $request);
        }

        return response()->json(['success' => true, 'data' => $result]);
    }

    /**
     * @param  Builder<Product>  $query
     */
    private function available(Builder $query): void
    {
        $query->where('is_active', true)->where('stock_quantity', '>', 0);
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        $restockRequest = RestockRequest::findOrFail($id);
        $restockRequest->delete();

        ActivityLog::record('DELETE_RESTOCK_REQUEST', "Removed a restock alert for product #{$restockRequest->product_id}", 'RestockRequest', $id, $request->user(), $request);

        return response()->json([
            'success' => true,
            'message' => 'Email removed',
        ]);
    }
}

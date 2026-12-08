<?php

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    private const GIFT_RED_BOXES_IMAGE = 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=400&q=80';

    private const OLD_GIFTS_IMAGE = 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=400&q=80';

    /**
     * Remove the duplicate singular "Gift" category while preserving its image on "Gifts".
     */
    public function up(): void
    {
        $duplicateGift = Category::where('slug', 'gift')->first();
        if (! $duplicateGift) {
            $duplicateGift = Category::where('name', 'Gift')->where('slug', '!=', 'gifts')->first();
        }

        $giftsCategory = Category::where('slug', 'gifts')->first();

        if ($duplicateGift && $giftsCategory) {
            $giftImage = trim((string) ($duplicateGift->image ?? ''));
            $targetImage = $giftImage !== '' ? $giftImage : self::GIFT_RED_BOXES_IMAGE;

            $giftsCategory->update([
                'image' => $targetImage,
                'is_active' => true,
                'is_featured' => true,
            ]);

            Product::where('category_id', $duplicateGift->id)->update(['category_id' => $giftsCategory->id]);
            Category::where('parent_id', $duplicateGift->id)->update(['parent_id' => $giftsCategory->id]);
            $duplicateGift->delete();

            return;
        }

        if ($duplicateGift && ! $giftsCategory) {
            $giftImage = trim((string) ($duplicateGift->image ?? ''));
            $duplicateGift->update([
                'name' => 'Gifts',
                'slug' => 'gifts',
                'subtitle' => $duplicateGift->subtitle ?: 'For Every Occasion',
                'image' => $giftImage !== '' ? $giftImage : self::GIFT_RED_BOXES_IMAGE,
                'is_active' => true,
                'is_featured' => true,
            ]);

            return;
        }

        if ($giftsCategory) {
            $currentImage = trim((string) ($giftsCategory->image ?? ''));
            if ($currentImage === '' || $currentImage === self::OLD_GIFTS_IMAGE) {
                $giftsCategory->update([
                    'image' => self::GIFT_RED_BOXES_IMAGE,
                ]);
            }
        }
    }

    /**
     * Reverse the migration (no-op: merged category data should remain consolidated).
     */
    public function down(): void
    {
        //
    }
};

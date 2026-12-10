-- Flash-sale tracking on order lines, and a one-time "stock returned" marker on orders.
-- Only needed on servers where `php artisan migrate` can't be run. Safe to run more than once.

SET @add_flash_item = IF(
  (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'order_items' AND COLUMN_NAME = 'flash_sale_item_id') = 0,
  'ALTER TABLE `order_items` ADD COLUMN `flash_sale_item_id` BIGINT UNSIGNED NULL AFTER `product_id`, ADD CONSTRAINT `order_items_flash_sale_item_id_foreign` FOREIGN KEY (`flash_sale_item_id`) REFERENCES `flash_sale_items` (`id`) ON DELETE SET NULL',
  'DO 0'
);
PREPARE add_flash_item FROM @add_flash_item;
EXECUTE add_flash_item;
DEALLOCATE PREPARE add_flash_item;

SET @add_stock_released = IF(
  (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'orders' AND COLUMN_NAME = 'stock_released_at') = 0,
  'ALTER TABLE `orders` ADD COLUMN `stock_released_at` TIMESTAMP NULL AFTER `payment_status`',
  'DO 0'
);
PREPARE add_stock_released FROM @add_stock_released;
EXECUTE add_stock_released;
DEALLOCATE PREPARE add_stock_released;

INSERT INTO `migrations` (`migration`, `batch`)
SELECT next_run.migration, next_run.batch FROM (
  SELECT '2026_12_10_091249_add_flash_sale_and_stock_release_tracking_to_orders' AS migration, COALESCE(MAX(`batch`), 0) + 1 AS batch FROM `migrations`
) AS next_run
WHERE NOT EXISTS (SELECT 1 FROM `migrations` WHERE `migration` = '2026_12_10_091249_add_flash_sale_and_stock_release_tracking_to_orders');

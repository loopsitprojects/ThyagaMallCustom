-- Adds the minimum number of units a customer must buy of each product (1 = no minimum).
-- Only needed on servers where `php artisan migrate` can't be run. Safe to run more than once.

SET @add_min_order_quantity = IF(
  (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'products' AND COLUMN_NAME = 'min_order_quantity') = 0,
  'ALTER TABLE `products` ADD COLUMN `min_order_quantity` SMALLINT UNSIGNED NOT NULL DEFAULT 1 AFTER `stock_quantity`',
  'DO 0'
);
PREPARE add_min_order_quantity FROM @add_min_order_quantity;
EXECUTE add_min_order_quantity;
DEALLOCATE PREPARE add_min_order_quantity;

INSERT INTO `migrations` (`migration`, `batch`)
SELECT next_run.migration, next_run.batch FROM (
  SELECT '2026_12_20_113811_add_min_order_quantity_to_products_table' AS migration, COALESCE(MAX(`batch`), 0) + 1 AS batch FROM `migrations`
) AS next_run
WHERE NOT EXISTS (SELECT 1 FROM `migrations` WHERE `migration` = '2026_12_20_113811_add_min_order_quantity_to_products_table');

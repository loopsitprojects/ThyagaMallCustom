-- Adds the merchant cost price (staff only) to products.
-- Only needed on servers where `php artisan migrate` can't be run. Safe to run more than once.

SET @add_cost_price = IF(
  (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'products' AND COLUMN_NAME = 'cost_price') = 0,
  'ALTER TABLE `products` ADD COLUMN `cost_price` DECIMAL(10,2) NULL AFTER `sale_price`',
  'DO 0'
);
PREPARE add_cost_price FROM @add_cost_price;
EXECUTE add_cost_price;
DEALLOCATE PREPARE add_cost_price;

INSERT INTO `migrations` (`migration`, `batch`)
SELECT next_run.migration, next_run.batch FROM (
  SELECT '2026_12_03_160956_add_cost_price_to_products_table' AS migration, COALESCE(MAX(`batch`), 0) + 1 AS batch FROM `migrations`
) AS next_run
WHERE NOT EXISTS (SELECT 1 FROM `migrations` WHERE `migration` = '2026_12_03_160956_add_cost_price_to_products_table');

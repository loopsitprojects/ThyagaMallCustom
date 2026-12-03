-- Private key that protects orders with a guessable (sequential) number.
-- Only needed on servers where `php artisan migrate` can't be run. Safe to run more than once.

SET @add_access_key = IF(
  (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'orders' AND COLUMN_NAME = 'access_key') = 0,
  'ALTER TABLE `orders` ADD COLUMN `access_key` VARCHAR(40) NULL AFTER `order_number`',
  'DO 0'
);
PREPARE add_access_key FROM @add_access_key;
EXECUTE add_access_key;
DEALLOCATE PREPARE add_access_key;

INSERT INTO `migrations` (`migration`, `batch`)
SELECT next_run.migration, next_run.batch FROM (
  SELECT '2026_12_03_163244_add_access_key_to_orders_table' AS migration, COALESCE(MAX(`batch`), 0) + 1 AS batch FROM `migrations`
) AS next_run
WHERE NOT EXISTS (SELECT 1 FROM `migrations` WHERE `migration` = '2026_12_03_163244_add_access_key_to_orders_table');

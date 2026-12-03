-- Adds optional per-admin page permissions JSON column to the admins table.
-- Safe to run on cPanel / phpMyAdmin.

ALTER TABLE `admins`
  ADD COLUMN `permissions` JSON NULL AFTER `role`;

INSERT INTO `migrations` (`migration`, `batch`)
SELECT next_run.migration, next_run.batch FROM (
  SELECT '2026_12_03_141500_add_permissions_to_admins_table' AS migration, COALESCE(MAX(`batch`), 0) + 1 AS batch FROM `migrations`
) AS next_run
WHERE NOT EXISTS (SELECT 1 FROM `migrations` WHERE `migration` = '2026_12_03_141500_add_permissions_to_admins_table');

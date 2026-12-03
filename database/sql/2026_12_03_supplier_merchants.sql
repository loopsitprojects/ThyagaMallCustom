-- Gives every product the merchant its SKU belongs to (SKU "#0002GM/77" -> merchant code 0002GM).
-- Until now merchants were guessed from the category, so waybills went to the wrong merchant.
--
-- * Creates one merchant per SKU code. Merchants whose name isn't known yet are called
--   "Supplier <code>": rename them in Admin > Merchants, and keep the code as it is.
-- * Only products with no merchant, or with one of the 8 sample merchants (MER-...), are changed.
--   Products a person gave another merchant are left alone. The sample merchants are not deleted.
-- * Import AFTER 2026_12_03_missing_products.sql. Safe to run more than once.

START TRANSACTION;

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0001SL', 'supplier-0001sl', '0001SL', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0001SL' OR `name` = 'Supplier 0001SL' OR `slug` = 'supplier-0001sl');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Gift Max', 'gift-max', '0002GM', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0002GM' OR `name` = 'Gift Max' OR `slug` = 'gift-max');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0003MO', 'supplier-0003mo', '0003MO', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0003MO' OR `name` = 'Supplier 0003MO' OR `slug` = 'supplier-0003mo');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0004TM', 'supplier-0004tm', '0004TM', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0004TM' OR `name` = 'Supplier 0004TM' OR `slug` = 'supplier-0004tm');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0005CI', 'supplier-0005ci', '0005CI', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0005CI' OR `name` = 'Supplier 0005CI' OR `slug` = 'supplier-0005ci');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0006SE', 'supplier-0006se', '0006SE', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0006SE' OR `name` = 'Supplier 0006SE' OR `slug` = 'supplier-0006se');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0008SLZ', 'supplier-0008slz', '0008SLZ', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0008SLZ' OR `name` = 'Supplier 0008SLZ' OR `slug` = 'supplier-0008slz');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Chocolate House', 'chocolate-house', '0011CH', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0011CH' OR `name` = 'Chocolate House' OR `slug` = 'chocolate-house');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0012KS', 'supplier-0012ks', '0012KS', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0012KS' OR `name` = 'Supplier 0012KS' OR `slug` = 'supplier-0012ks');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0013MT', 'supplier-0013mt', '0013MT', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0013MT' OR `name` = 'Supplier 0013MT' OR `slug` = 'supplier-0013mt');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0014CL', 'supplier-0014cl', '0014CL', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0014CL' OR `name` = 'Supplier 0014CL' OR `slug` = 'supplier-0014cl');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Living Styles', 'living-styles', '0015LS', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0015LS' OR `name` = 'Living Styles' OR `slug` = 'living-styles');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0016PIF', 'supplier-0016pif', '0016PIF', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0016PIF' OR `name` = 'Supplier 0016PIF' OR `slug` = 'supplier-0016pif');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0017VSC', 'supplier-0017vsc', '0017VSC', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0017VSC' OR `name` = 'Supplier 0017VSC' OR `slug` = 'supplier-0017vsc');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Dinapala Group', 'dinapala-group', '0018DG', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0018DG' OR `name` = 'Dinapala Group' OR `slug` = 'dinapala-group');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0019NIB', 'supplier-0019nib', '0019NIB', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0019NIB' OR `name` = 'Supplier 0019NIB' OR `slug` = 'supplier-0019nib');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0020HE', 'supplier-0020he', '0020HE', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0020HE' OR `name` = 'Supplier 0020HE' OR `slug` = 'supplier-0020he');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0021NLAF', 'supplier-0021nlaf', '0021NLAF', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0021NLAF' OR `name` = 'Supplier 0021NLAF' OR `slug` = 'supplier-0021nlaf');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0022SK', 'supplier-0022sk', '0022SK', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0022SK' OR `name` = 'Supplier 0022SK' OR `slug` = 'supplier-0022sk');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0023ME', 'supplier-0023me', '0023ME', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0023ME' OR `name` = 'Supplier 0023ME' OR `slug` = 'supplier-0023me');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0023SA', 'supplier-0023sa', '0023SA', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0023SA' OR `name` = 'Supplier 0023SA' OR `slug` = 'supplier-0023sa');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0024BPSL', 'supplier-0024bpsl', '0024BPSL', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0024BPSL' OR `name` = 'Supplier 0024BPSL' OR `slug` = 'supplier-0024bpsl');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0025SP', 'supplier-0025sp', '0025SP', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0025SP' OR `name` = 'Supplier 0025SP' OR `slug` = 'supplier-0025sp');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0028LP', 'supplier-0028lp', '0028LP', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0028LP' OR `name` = 'Supplier 0028LP' OR `slug` = 'supplier-0028lp');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0029', 'supplier-0029', '0029', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0029' OR `name` = 'Supplier 0029' OR `slug` = 'supplier-0029');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 0033ST', 'supplier-0033st', '0033ST', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '0033ST' OR `name` = 'Supplier 0033ST' OR `slug` = 'supplier-0033st');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 030', 'supplier-030', '030', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '030' OR `name` = 'Supplier 030' OR `slug` = 'supplier-030');

INSERT INTO `merchants` (`name`, `slug`, `code`, `commission_rate`, `status`, `is_featured`, `created_at`, `updated_at`)
SELECT 'Supplier 032TM', 'supplier-032tm', '032TM', 0, 'active', 0, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `merchants` WHERE `code` = '032TM' OR `name` = 'Supplier 032TM' OR `slug` = 'supplier-032tm');

-- Sample merchants off first: products without a merchant code in their SKU become "Thyaga In-House / Direct".
UPDATE `products` `p` JOIN `merchants` `m` ON `m`.`id` = `p`.`merchant_id`
SET `p`.`merchant_id` = NULL
WHERE `m`.`code` IN ('MER-SPC-01','MER-ODL-02','MER-DLM-03','MER-SNG-04','MER-KLS-05','MER-DMR-06','MER-BKH-07','MER-SNS-08');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0001SL' OR `name` = 'Supplier 0001SL' ORDER BY `code` = '0001SL' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0001SL%' OR `sku` LIKE '#0001SL%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0002GM' OR `name` = 'Gift Max' ORDER BY `code` = '0002GM' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0002GM%' OR `sku` LIKE '#0002GM%' OR `sku` IN ('000GM/467', '#000GM/467'));

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0003MO' OR `name` = 'Supplier 0003MO' ORDER BY `code` = '0003MO' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0003MO%' OR `sku` LIKE '#0003MO%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0004TM' OR `name` = 'Supplier 0004TM' ORDER BY `code` = '0004TM' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0004TM%' OR `sku` LIKE '#0004TM%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0005CI' OR `name` = 'Supplier 0005CI' ORDER BY `code` = '0005CI' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0005CI%' OR `sku` LIKE '#0005CI%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0006SE' OR `name` = 'Supplier 0006SE' ORDER BY `code` = '0006SE' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0006SE%' OR `sku` LIKE '#0006SE%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0008SLZ' OR `name` = 'Supplier 0008SLZ' ORDER BY `code` = '0008SLZ' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0008SLZ%' OR `sku` LIKE '#0008SLZ%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0011CH' OR `name` = 'Chocolate House' ORDER BY `code` = '0011CH' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0011CH%' OR `sku` LIKE '#0011CH%' OR `sku` IN ('001CH/40', '#001CH/40'));

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0012KS' OR `name` = 'Supplier 0012KS' ORDER BY `code` = '0012KS' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0012KS%' OR `sku` LIKE '#0012KS%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0013MT' OR `name` = 'Supplier 0013MT' ORDER BY `code` = '0013MT' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0013MT%' OR `sku` LIKE '#0013MT%' OR `sku` IN ('0003MT/16', '#0003MT/16'));

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0014CL' OR `name` = 'Supplier 0014CL' ORDER BY `code` = '0014CL' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0014CL%' OR `sku` LIKE '#0014CL%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0015LS' OR `name` = 'Living Styles' ORDER BY `code` = '0015LS' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0015LS%' OR `sku` LIKE '#0015LS%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0016PIF' OR `name` = 'Supplier 0016PIF' ORDER BY `code` = '0016PIF' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0016PIF%' OR `sku` LIKE '#0016PIF%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0017VSC' OR `name` = 'Supplier 0017VSC' ORDER BY `code` = '0017VSC' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0017VSC%' OR `sku` LIKE '#0017VSC%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0018DG' OR `name` = 'Dinapala Group' ORDER BY `code` = '0018DG' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0018DG%' OR `sku` LIKE '#0018DG%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0019NIB' OR `name` = 'Supplier 0019NIB' ORDER BY `code` = '0019NIB' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0019NIB%' OR `sku` LIKE '#0019NIB%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0020HE' OR `name` = 'Supplier 0020HE' ORDER BY `code` = '0020HE' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0020HE%' OR `sku` LIKE '#0020HE%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0021NLAF' OR `name` = 'Supplier 0021NLAF' ORDER BY `code` = '0021NLAF' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0021NLAF%' OR `sku` LIKE '#0021NLAF%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0022SK' OR `name` = 'Supplier 0022SK' ORDER BY `code` = '0022SK' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0022SK%' OR `sku` LIKE '#0022SK%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0023ME' OR `name` = 'Supplier 0023ME' ORDER BY `code` = '0023ME' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0023ME%' OR `sku` LIKE '#0023ME%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0023SA' OR `name` = 'Supplier 0023SA' ORDER BY `code` = '0023SA' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0023SA%' OR `sku` LIKE '#0023SA%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0024BPSL' OR `name` = 'Supplier 0024BPSL' ORDER BY `code` = '0024BPSL' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0024BPSL%' OR `sku` LIKE '#0024BPSL%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0025SP' OR `name` = 'Supplier 0025SP' ORDER BY `code` = '0025SP' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0025SP%' OR `sku` LIKE '#0025SP%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0028LP' OR `name` = 'Supplier 0028LP' ORDER BY `code` = '0028LP' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0028LP%' OR `sku` LIKE '#0028LP%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0029' OR `name` = 'Supplier 0029' ORDER BY `code` = '0029' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0029/%' OR `sku` LIKE '#0029/%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '0033ST' OR `name` = 'Supplier 0033ST' ORDER BY `code` = '0033ST' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '0033ST%' OR `sku` LIKE '#0033ST%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '030' OR `name` = 'Supplier 030' ORDER BY `code` = '030' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '030/%' OR `sku` LIKE '#030/%');

UPDATE `products` SET `merchant_id` = (SELECT `id` FROM `merchants` WHERE `code` = '032TM' OR `name` = 'Supplier 032TM' ORDER BY `code` = '032TM' DESC LIMIT 1)
WHERE `merchant_id` IS NULL AND (`sku` LIKE '032TM%' OR `sku` LIKE '#032TM%');

COMMIT;

-- Homepage hero image carousel: the 8 mall.thyaga.lk slides (Home, Beauty, Electronics, Fashion, Food, Gaming, Gifts, Toys)
-- For servers without SSH: import in phpMyAdmin (select the database -> Import). Safe to run more than once.
-- Needs: the hero_banner_images table (database/sql/2026_11_06_hero_banner_images.sql) and the images in public/uploads/hero/ (deployed with the code).

INSERT INTO `hero_banner_images` (`image_path`, `alt_text`, `title`, `subtitle`, `cta_text`, `link`, `sort_order`, `is_active`, `created_at`, `updated_at`)
SELECT 'hero/bWRktQSUL3ACXMiMXcxjUejaMWhdYifXEaCpV6R6.jpg', 'Shop Home at Thyaga Mall', 'Home', 'Everything Your Home Needs,\nAll in One Place', 'Shop Home', '/shop?category=home', 1, 1 , NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `hero_banner_images` WHERE `image_path` = 'hero/bWRktQSUL3ACXMiMXcxjUejaMWhdYifXEaCpV6R6.jpg');

INSERT INTO `hero_banner_images` (`image_path`, `alt_text`, `title`, `subtitle`, `cta_text`, `link`, `sort_order`, `is_active`, `created_at`, `updated_at`)
SELECT 'hero/HY9wkGcEpc2Sfqrm9kxavLTYfHUwUMOrFQRSuwpw.jpg', 'Shop Beauty at Thyaga Mall', 'Beauty', 'Discover Beauty Essentials\nMade for You', 'Shop Beauty', '/shop?category=beauty', 2, 1 , NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `hero_banner_images` WHERE `image_path` = 'hero/HY9wkGcEpc2Sfqrm9kxavLTYfHUwUMOrFQRSuwpw.jpg');

INSERT INTO `hero_banner_images` (`image_path`, `alt_text`, `title`, `subtitle`, `cta_text`, `link`, `sort_order`, `is_active`, `created_at`, `updated_at`)
SELECT 'hero/BEl9pyQ3JSUUoHVKy4vBWFF89z9wqAsxQXRaGmRN.jpg', 'Shop Electronics at Thyaga Mall', 'Electronics', 'Smart Technology for\nEveryday Life', 'Shop Electronics', '/shop?category=electronics', 3, 1 , NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `hero_banner_images` WHERE `image_path` = 'hero/BEl9pyQ3JSUUoHVKy4vBWFF89z9wqAsxQXRaGmRN.jpg');

INSERT INTO `hero_banner_images` (`image_path`, `alt_text`, `title`, `subtitle`, `cta_text`, `link`, `sort_order`, `is_active`, `created_at`, `updated_at`)
SELECT 'hero/JjKAjUHFIBAiVqdGuiAbzQhFS0JngjArM6aiRXXp.jpg', 'Shop Fashion at Thyaga Mall', 'Fashion', 'Find Your Style.\nWear It Your Way.', 'Shop Fashion', '/shop?category=fashion', 4, 1 , NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `hero_banner_images` WHERE `image_path` = 'hero/JjKAjUHFIBAiVqdGuiAbzQhFS0JngjArM6aiRXXp.jpg');

INSERT INTO `hero_banner_images` (`image_path`, `alt_text`, `title`, `subtitle`, `cta_text`, `link`, `sort_order`, `is_active`, `created_at`, `updated_at`)
SELECT 'hero/yUpSYjiwTryRkYaDuYyJUZihiz31bJSTlNt3eJHt.jpg', 'Shop Food at Thyaga Mall', 'Food', 'Snacks, Essentials\n& More', 'Shop Food', '/shop?category=food', 5, 1 , NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `hero_banner_images` WHERE `image_path` = 'hero/yUpSYjiwTryRkYaDuYyJUZihiz31bJSTlNt3eJHt.jpg');

INSERT INTO `hero_banner_images` (`image_path`, `alt_text`, `title`, `subtitle`, `cta_text`, `link`, `sort_order`, `is_active`, `created_at`, `updated_at`)
SELECT 'hero/wnU43QmR3RgrCQNiMTZRhBd7VXI4T7Cj5QNt78fX.jpg', 'Shop Gaming at Thyaga Mall', 'Gaming', 'Level Up Your\nGaming Experience', 'Shop Gaming', '/shop?category=sports-and-gaming', 6, 1 , NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `hero_banner_images` WHERE `image_path` = 'hero/wnU43QmR3RgrCQNiMTZRhBd7VXI4T7Cj5QNt78fX.jpg');

INSERT INTO `hero_banner_images` (`image_path`, `alt_text`, `title`, `subtitle`, `cta_text`, `link`, `sort_order`, `is_active`, `created_at`, `updated_at`)
SELECT 'hero/g3AqkKMZGBiBdvGaS1yisXKzoiestWC5DQkScqK0.jpg', 'Shop Gift & Hampers at Thyaga Mall', 'Gifts', 'Thoughtful Gifts\nfor Every Occasion', 'Shop Gifts', '/shop?category=gifts', 7, 1 , NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `hero_banner_images` WHERE `image_path` = 'hero/g3AqkKMZGBiBdvGaS1yisXKzoiestWC5DQkScqK0.jpg');

INSERT INTO `hero_banner_images` (`image_path`, `alt_text`, `title`, `subtitle`, `cta_text`, `link`, `sort_order`, `is_active`, `created_at`, `updated_at`)
SELECT 'hero/lsynoobSN3GACbrFsjC7NBqNXTmMkyl5F3CmcbPp.jpg', 'Shop Toys at Thyaga Mall', 'Toys', 'Fun, Learning\n& Adventure', 'Shop Toys', '/shop?category=toys', 8, 1 , NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `hero_banner_images` WHERE `image_path` = 'hero/lsynoobSN3GACbrFsjC7NBqNXTmMkyl5F3CmcbPp.jpg');

-- Show the image carousel instead of the 3D scene (Admin -> Hero Slides can switch it back)
INSERT INTO `site_settings` (`key`, `value`, `created_at`, `updated_at`)
SELECT 'hero_mode', 'images', NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `site_settings` WHERE `key` = 'hero_mode');
UPDATE `site_settings` SET `value` = 'images', `updated_at` = NOW() WHERE `key` = 'hero_mode';

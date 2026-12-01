-- Ensures all main mall.thyaga.lk categories exist, are active, featured on the homepage, and have tile icons & gradient colours.
-- Removes the duplicate singular 'gift' category after moving any of its products to 'gifts'.
-- Safe to run more than once (idempotent). Preserves custom admin names, subtitles, and non-empty images.

INSERT INTO `categories` (`parent_id`, `name`, `slug`, `image`, `icon`, `description`, `subtitle`, `color_from`, `color_to`, `sort_order`, `is_featured`, `show_in_menu`, `is_active`, `created_at`, `updated_at`)
SELECT NULL, 'Gaming', 'gaming', 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=400&q=80', 'Gamepad2', NULL, 'Play More', '#818cf8', '#4338ca', 7, 1, 0, 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `categories` WHERE `slug` = 'gaming');
UPDATE `categories`
SET `is_active` = 1,
    `is_featured` = 1,
    `icon` = COALESCE(NULLIF(`icon`, ''), 'Gamepad2'),
    `color_from` = COALESCE(NULLIF(`color_from`, ''), '#818cf8'),
    `color_to` = COALESCE(NULLIF(`color_to`, ''), '#4338ca'),
    `subtitle` = COALESCE(NULLIF(`subtitle`, ''), 'Play More'),
    `image` = COALESCE(NULLIF(`image`, ''), 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=400&q=80')
WHERE `slug` = 'gaming';

INSERT INTO `categories` (`parent_id`, `name`, `slug`, `image`, `icon`, `description`, `subtitle`, `color_from`, `color_to`, `sort_order`, `is_featured`, `show_in_menu`, `is_active`, `created_at`, `updated_at`)
SELECT NULL, 'Gifts', 'gifts', 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=400&q=80', 'PartyPopper', NULL, 'For Every Occasion', '#fb923c', '#c2410c', 8, 1, 0, 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `categories` WHERE `slug` = 'gifts');
UPDATE `categories`
SET `is_active` = 1,
    `is_featured` = 1,
    `icon` = COALESCE(NULLIF(`icon`, ''), 'PartyPopper'),
    `color_from` = COALESCE(NULLIF(`color_from`, ''), '#fb923c'),
    `color_to` = COALESCE(NULLIF(`color_to`, ''), '#c2410c'),
    `subtitle` = COALESCE(NULLIF(`subtitle`, ''), 'For Every Occasion'),
    `image` = COALESCE(NULLIF(`image`, ''), 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=400&q=80')
WHERE `slug` = 'gifts';

-- Merge any products/sub-categories from duplicate 'gift' into 'gifts' and delete 'gift'
UPDATE `products` p
JOIN `categories` old_c ON p.`category_id` = old_c.`id` AND old_c.`slug` = 'gift'
JOIN `categories` new_c ON new_c.`slug` = 'gifts'
SET p.`category_id` = new_c.`id`;

UPDATE `categories` child_c
JOIN (SELECT `id` FROM `categories` WHERE `slug` = 'gift' LIMIT 1) AS old_c ON child_c.`parent_id` = old_c.`id`
JOIN (SELECT `id` FROM `categories` WHERE `slug` = 'gifts' LIMIT 1) AS new_c
SET child_c.`parent_id` = new_c.`id`;

DELETE FROM `categories` WHERE `slug` = 'gift';

INSERT INTO `categories` (`parent_id`, `name`, `slug`, `image`, `icon`, `description`, `subtitle`, `color_from`, `color_to`, `sort_order`, `is_featured`, `show_in_menu`, `is_active`, `created_at`, `updated_at`)
SELECT NULL, 'Wellness', 'wellness', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80', 'HeartPulse', NULL, 'Live Well', '#fb7185', '#e11d48', 9, 1, 0, 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `categories` WHERE `slug` = 'wellness');
UPDATE `categories`
SET `is_active` = 1,
    `is_featured` = 1,
    `icon` = COALESCE(NULLIF(`icon`, ''), 'HeartPulse'),
    `color_from` = COALESCE(NULLIF(`color_from`, ''), '#fb7185'),
    `color_to` = COALESCE(NULLIF(`color_to`, ''), '#e11d48'),
    `subtitle` = COALESCE(NULLIF(`subtitle`, ''), 'Live Well'),
    `image` = COALESCE(NULLIF(`image`, ''), 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80')
WHERE `slug` = 'wellness';

INSERT INTO `categories` (`parent_id`, `name`, `slug`, `image`, `icon`, `description`, `subtitle`, `color_from`, `color_to`, `sort_order`, `is_featured`, `show_in_menu`, `is_active`, `created_at`, `updated_at`)
SELECT NULL, 'Sports Nutrition', 'sports-nutrition', 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=400&q=80', 'Dumbbell', NULL, 'Fuel Your Fitness', '#a78bfa', '#36135d', 10, 1, 0, 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `categories` WHERE `slug` = 'sports-nutrition');
UPDATE `categories`
SET `is_active` = 1,
    `is_featured` = 1,
    `icon` = COALESCE(NULLIF(`icon`, ''), 'Dumbbell'),
    `color_from` = COALESCE(NULLIF(`color_from`, ''), '#a78bfa'),
    `color_to` = COALESCE(NULLIF(`color_to`, ''), '#36135d'),
    `subtitle` = COALESCE(NULLIF(`subtitle`, ''), 'Fuel Your Fitness'),
    `image` = COALESCE(NULLIF(`image`, ''), 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=400&q=80')
WHERE `slug` = 'sports-nutrition';

INSERT INTO `categories` (`parent_id`, `name`, `slug`, `image`, `icon`, `description`, `subtitle`, `color_from`, `color_to`, `sort_order`, `is_featured`, `show_in_menu`, `is_active`, `created_at`, `updated_at`)
SELECT NULL, 'Sports and Gaming', 'sports-and-gaming', 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80', 'Gamepad2', NULL, 'Play More', '#818cf8', '#4338ca', 11, 1, 0, 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `categories` WHERE `slug` = 'sports-and-gaming');
UPDATE `categories`
SET `is_active` = 1,
    `is_featured` = 1,
    `icon` = COALESCE(NULLIF(`icon`, ''), 'Gamepad2'),
    `color_from` = COALESCE(NULLIF(`color_from`, ''), '#818cf8'),
    `color_to` = COALESCE(NULLIF(`color_to`, ''), '#4338ca'),
    `subtitle` = COALESCE(NULLIF(`subtitle`, ''), 'Play More'),
    `image` = COALESCE(NULLIF(`image`, ''), 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80')
WHERE `slug` = 'sports-and-gaming';

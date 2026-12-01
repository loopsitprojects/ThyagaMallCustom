-- Ensures all main mall.thyaga.lk categories exist, are active, featured on the homepage, and have tile icons & gradient colours.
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
SELECT NULL, 'Gift', 'gift', 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=400&q=80', 'Gift', NULL, 'Wrapped With Love', '#f472b6', '#9d174d', 8, 1, 0, 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM `categories` WHERE `slug` = 'gift');
UPDATE `categories`
SET `is_active` = 1,
    `is_featured` = 1,
    `icon` = COALESCE(NULLIF(`icon`, ''), 'Gift'),
    `color_from` = COALESCE(NULLIF(`color_from`, ''), '#f472b6'),
    `color_to` = COALESCE(NULLIF(`color_to`, ''), '#9d174d'),
    `subtitle` = COALESCE(NULLIF(`subtitle`, ''), 'Wrapped With Love'),
    `image` = COALESCE(NULLIF(`image`, ''), 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=400&q=80')
WHERE `slug` = 'gift';

INSERT INTO `categories` (`parent_id`, `name`, `slug`, `image`, `icon`, `description`, `subtitle`, `color_from`, `color_to`, `sort_order`, `is_featured`, `show_in_menu`, `is_active`, `created_at`, `updated_at`)
SELECT NULL, 'Gifts', 'gifts', 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=400&q=80', 'PartyPopper', NULL, 'For Every Occasion', '#fb923c', '#c2410c', 9, 1, 0, 1, NOW(), NOW() FROM DUAL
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

INSERT INTO `categories` (`parent_id`, `name`, `slug`, `image`, `icon`, `description`, `subtitle`, `color_from`, `color_to`, `sort_order`, `is_featured`, `show_in_menu`, `is_active`, `created_at`, `updated_at`)
SELECT NULL, 'Wellness', 'wellness', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80', 'HeartPulse', NULL, 'Live Well', '#fb7185', '#e11d48', 10, 1, 0, 1, NOW(), NOW() FROM DUAL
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
SELECT NULL, 'Sports Nutrition', 'sports-nutrition', 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=400&q=80', 'Dumbbell', NULL, 'Fuel Your Fitness', '#a78bfa', '#36135d', 11, 1, 0, 1, NOW(), NOW() FROM DUAL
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
SELECT NULL, 'Sports and Gaming', 'sports-and-gaming', 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80', 'Gamepad2', NULL, 'Play More', '#818cf8', '#4338ca', 12, 1, 0, 1, NOW(), NOW() FROM DUAL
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

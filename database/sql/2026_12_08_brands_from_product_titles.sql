-- Brands found in product titles, and links products to them.
-- Safe to run more than once: brands are created only when their slug is missing, and only
-- products with no brand yet are linked, so brands set by an admin are never changed.
-- A title matches when it starts with the brand name followed by a space (case-insensitive).

START TRANSACTION;

SET @next_sort := (SELECT COALESCE(MAX(sort_order), 0) FROM brands);

INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Philips', 'philips', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'philips');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Samsung', 'samsung', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'samsung');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Apple', 'apple', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'apple');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Google', 'google', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'google');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Nike', 'nike', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'nike');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Cadbury', 'cadbury', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'cadbury');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'JOYROOM', 'joyroom', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'joyroom');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'BAVIN', 'bavin', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'bavin');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Porodo', 'porodo', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'porodo');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Buldak', 'buldak', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'buldak');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Abans', 'abans', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'abans');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Surya ProShield', 'surya-proshield', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'surya-proshield');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Black+Decker', 'black-decker', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'black-decker');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Panasonic', 'panasonic', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'panasonic');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Sharge', 'sharge', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'sharge');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Geepas', 'geepas', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'geepas');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Aspor', 'aspor', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'aspor');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Tronsmart', 'tronsmart', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'tronsmart');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Mitshu', 'mitshu', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'mitshu');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'SoundPEATS', 'soundpeats', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'soundpeats');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Wipro', 'wipro', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'wipro');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Bright', 'bright', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'bright');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'VESTA', 'vesta', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'vesta');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Sony', 'sony', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'sony');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'DSP', 'dsp', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'dsp');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Medicube', 'medicube', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'medicube');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Sokany', 'sokany', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'sokany');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Konka', 'konka', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'konka');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Hisense', 'hisense', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'hisense');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Taiko', 'taiko', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'taiko');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'NaiMiris', 'naimiris', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'naimiris');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Mabroc', 'mabroc', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'mabroc');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Enzon', 'enzon', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'enzon');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Armaf', 'armaf', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'armaf');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Maison Alhambra', 'maison-alhambra', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'maison-alhambra');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Lattafa', 'lattafa', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'lattafa');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'French Avenue', 'french-avenue', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'french-avenue');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Afnan', 'afnan', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'afnan');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Cello', 'cello', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'cello');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Suga', 'suga', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'suga');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Havells', 'havells', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'havells');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Bajaj', 'bajaj', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'bajaj');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Pioneer', 'pioneer', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'pioneer');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Akko', 'akko', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'akko');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Fuji', 'fuji', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'fuji');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Sharp', 'sharp', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'sharp');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Voltas', 'voltas', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'voltas');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'IGL', 'igl', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'igl');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'FLICO', 'flico', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'flico');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'OREL', 'orel', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'orel');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Euro', 'euro', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'euro');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'NMX', 'nmx', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'nmx');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Applied Nutrition', 'applied-nutrition', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'applied-nutrition');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'CeraVe', 'cerave', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'cerave');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'COSRX', 'cosrx', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'cosrx');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Arencia', 'arencia', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'arencia');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Beauty of Joseon', 'beauty-of-joseon', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'beauty-of-joseon');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'SKIN1004', 'skin1004', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'skin1004');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Whittaker''s', 'whittakers', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'whittakers');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Jimmy Choo', 'jimmy-choo', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'jimmy-choo');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Ferrero Rocher', 'ferrero-rocher', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'ferrero-rocher');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Haribo', 'haribo', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'haribo');
INSERT INTO brands (name, slug, is_featured, sort_order, is_active, created_at, updated_at)
SELECT 'Moxom', 'moxom', 0, (@next_sort := @next_sort + 1), 1, NOW(), NOW() FROM DUAL
WHERE NOT EXISTS (SELECT 1 FROM brands WHERE slug = 'moxom');

UPDATE products p JOIN brands b ON b.slug = 'philips'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Philips %');
UPDATE products p JOIN brands b ON b.slug = 'samsung'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Samsung %');
UPDATE products p JOIN brands b ON b.slug = 'apple'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Apple %');
UPDATE products p JOIN brands b ON b.slug = 'google'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Google %');
UPDATE products p JOIN brands b ON b.slug = 'nike'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Nike %');
UPDATE products p JOIN brands b ON b.slug = 'cadbury'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Cadbury %');
UPDATE products p JOIN brands b ON b.slug = 'joyroom'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Joyroom %');
UPDATE products p JOIN brands b ON b.slug = 'bavin'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Bavin %');
UPDATE products p JOIN brands b ON b.slug = 'porodo'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Porodo %');
UPDATE products p JOIN brands b ON b.slug = 'buldak'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Buldak %');
UPDATE products p JOIN brands b ON b.slug = 'abans'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Abans %');
UPDATE products p JOIN brands b ON b.slug = 'surya-proshield'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Surya ProShield %');
UPDATE products p JOIN brands b ON b.slug = 'black-decker'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Black+Decker %' OR p.name LIKE 'Black and Decker %' OR p.name LIKE 'Black & Decker %');
UPDATE products p JOIN brands b ON b.slug = 'panasonic'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Panasonic %');
UPDATE products p JOIN brands b ON b.slug = 'sharge'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Sharge %');
UPDATE products p JOIN brands b ON b.slug = 'geepas'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Geepas %');
UPDATE products p JOIN brands b ON b.slug = 'aspor'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Aspor %');
UPDATE products p JOIN brands b ON b.slug = 'tronsmart'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Tronsmart %');
UPDATE products p JOIN brands b ON b.slug = 'mitshu'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Mitshu %');
UPDATE products p JOIN brands b ON b.slug = 'soundpeats'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Soundpeats %');
UPDATE products p JOIN brands b ON b.slug = 'wipro'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Wipro %');
UPDATE products p JOIN brands b ON b.slug = 'bright'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Bright %');
UPDATE products p JOIN brands b ON b.slug = 'vesta'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Vesta %');
UPDATE products p JOIN brands b ON b.slug = 'sony'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Sony %');
UPDATE products p JOIN brands b ON b.slug = 'dsp'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'DSP %');
UPDATE products p JOIN brands b ON b.slug = 'medicube'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Medicube %');
UPDATE products p JOIN brands b ON b.slug = 'sokany'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Sokany %');
UPDATE products p JOIN brands b ON b.slug = 'konka'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Konka %');
UPDATE products p JOIN brands b ON b.slug = 'hisense'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Hisense %');
UPDATE products p JOIN brands b ON b.slug = 'taiko'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Taiko %');
UPDATE products p JOIN brands b ON b.slug = 'naimiris'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'NaiMiris %');
UPDATE products p JOIN brands b ON b.slug = 'mabroc'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Mabroc %');
UPDATE products p JOIN brands b ON b.slug = 'enzon'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Enzon %');
UPDATE products p JOIN brands b ON b.slug = 'armaf'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Armaf %');
UPDATE products p JOIN brands b ON b.slug = 'maison-alhambra'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Maison Alhambra %');
UPDATE products p JOIN brands b ON b.slug = 'lattafa'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Lattafa %');
UPDATE products p JOIN brands b ON b.slug = 'french-avenue'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'French Avenue %');
UPDATE products p JOIN brands b ON b.slug = 'afnan'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Afnan %');
UPDATE products p JOIN brands b ON b.slug = 'cello'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Cello %');
UPDATE products p JOIN brands b ON b.slug = 'suga'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Suga %');
UPDATE products p JOIN brands b ON b.slug = 'havells'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Havells %');
UPDATE products p JOIN brands b ON b.slug = 'bajaj'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Bajaj %');
UPDATE products p JOIN brands b ON b.slug = 'pioneer'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Pioneer %');
UPDATE products p JOIN brands b ON b.slug = 'akko'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Akko %');
UPDATE products p JOIN brands b ON b.slug = 'fuji'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Fuji %');
UPDATE products p JOIN brands b ON b.slug = 'sharp'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Sharp %');
UPDATE products p JOIN brands b ON b.slug = 'voltas'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Voltas %');
UPDATE products p JOIN brands b ON b.slug = 'igl'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'IGL %');
UPDATE products p JOIN brands b ON b.slug = 'flico'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'FLICO %');
UPDATE products p JOIN brands b ON b.slug = 'orel'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'OREL %');
UPDATE products p JOIN brands b ON b.slug = 'euro'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Euro %');
UPDATE products p JOIN brands b ON b.slug = 'nmx'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'NMX %');
UPDATE products p JOIN brands b ON b.slug = 'applied-nutrition'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Applied Nutrition %');
UPDATE products p JOIN brands b ON b.slug = 'cerave'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'CeraVe %');
UPDATE products p JOIN brands b ON b.slug = 'cosrx'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'COSRX %');
UPDATE products p JOIN brands b ON b.slug = 'arencia'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Arencia %');
UPDATE products p JOIN brands b ON b.slug = 'beauty-of-joseon'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Beauty of Joseon %');
UPDATE products p JOIN brands b ON b.slug = 'skin1004'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'SKIN1004 %');
UPDATE products p JOIN brands b ON b.slug = 'whittakers'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Whittakers %' OR p.name LIKE 'Whittaker''s %' OR p.name LIKE 'Whittaker’s %');
UPDATE products p JOIN brands b ON b.slug = 'jimmy-choo'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Jimmy Choo %');
UPDATE products p JOIN brands b ON b.slug = 'ferrero-rocher'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Ferrero Rocher %');
UPDATE products p JOIN brands b ON b.slug = 'haribo'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Haribo %');
UPDATE products p JOIN brands b ON b.slug = 'moxom'
SET p.brand_id = b.id, p.updated_at = NOW()
WHERE p.brand_id IS NULL AND (p.name LIKE 'Moxom %');

COMMIT;

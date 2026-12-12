BEGIN;

UPDATE khoa_hoc SET is_published = true WHERE slug = 'hsk-2';

INSERT INTO bai_hoc (course_id, number, slug, title, is_published)
SELECT c.id, n, c.slug || '-' || lpad(n::text, 2, '0'), 'Bài ' || lpad(n::text, 2, '0'), true
FROM khoa_hoc c
CROSS JOIN generate_series(1, 15) AS n
WHERE c.slug = 'hsk-2'
ON CONFLICT (course_id, number) DO UPDATE SET is_published = true;

COMMIT;

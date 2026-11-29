BEGIN;

UPDATE bai_hoc
SET is_published = false
WHERE course_id IN (
  SELECT id FROM khoa_hoc
  WHERE slug IN ('hsk-2', 'hsk-3', 'hsk-4', 'hsk-5', 'hsk-6')
);

UPDATE bai_doc
SET is_published = false
WHERE course_id IN (
  SELECT id FROM khoa_hoc
  WHERE slug IN ('hsk-2', 'hsk-3', 'hsk-4', 'hsk-5', 'hsk-6')
);

UPDATE bai_hoc
SET is_published = false
WHERE number > 15
  AND course_id = (SELECT id FROM khoa_hoc WHERE slug = 'hsk-1');

UPDATE khoa_hoc
SET is_published = false
WHERE slug IN ('hsk-2', 'hsk-3', 'hsk-4', 'hsk-5', 'hsk-6');

COMMIT;

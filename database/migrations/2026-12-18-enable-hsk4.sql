-- Run once after 2026-12-14-course-access.sql and 2026-12-14-hsk4.sql.
-- Later administrator changes to course access are independent of this release.
UPDATE khoa_hoc AS course
SET access_locked_at = NULL
WHERE course.slug = 'hsk-4' AND course.is_published AND course.access_locked_at IS NOT NULL
  AND (SELECT count(DISTINCT number) FROM bai_hoc
       WHERE course_id = course.id AND is_published AND number BETWEEN 1 AND 20) = 20;

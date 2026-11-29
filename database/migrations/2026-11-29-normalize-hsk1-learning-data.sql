BEGIN;

ALTER TABLE cau_hoi_kiem_tra
  ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS created_by uuid REFERENCES nguoi_dung (id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now();

INSERT INTO tien_do_bai_hoc (user_id, lesson_id, completed_at, last_activity_at)
SELECT progress.user_id, lesson.id, progress.completed_at, progress.completed_at
FROM tien_do_bai_hsk1 AS progress
JOIN khoa_hoc AS course ON course.slug = 'hsk-1'
JOIN bai_hoc AS lesson
  ON lesson.course_id = course.id
 AND lesson.number = progress.lesson_number
ON CONFLICT (user_id, lesson_id) DO UPDATE
SET completed_at = COALESCE(tien_do_bai_hoc.completed_at, EXCLUDED.completed_at),
    last_activity_at = GREATEST(tien_do_bai_hoc.last_activity_at, EXCLUDED.last_activity_at);

INSERT INTO bai_kiem_tra (kind, lesson_id, title)
SELECT 'lesson', lesson.id, 'Bài tập bổ sung · Bài ' || lesson.number
FROM (
  SELECT DISTINCT lesson_id
  FROM (
    SELECT lesson.id AS lesson_id
    FROM bai_tap_hsk1 AS exercise
    JOIN khoa_hoc AS course ON course.slug = 'hsk-1'
    JOIN bai_hoc AS lesson
      ON lesson.course_id = course.id
     AND lesson.number = exercise.lesson_number
  ) AS lesson_exercises
) AS lessons
JOIN bai_hoc AS lesson ON lesson.id = lessons.lesson_id
ON CONFLICT (lesson_id) DO NOTHING;

WITH legacy_questions AS (
  SELECT exercise.*,
         lesson.id AS lesson_id,
         quiz.id AS quiz_id,
         row_number() OVER (
           PARTITION BY quiz.id
           ORDER BY exercise.created_at, exercise.id
         ) AS question_order
  FROM bai_tap_hsk1 AS exercise
  JOIN khoa_hoc AS course ON course.slug = 'hsk-1'
  JOIN bai_hoc AS lesson
    ON lesson.course_id = course.id
   AND lesson.number = exercise.lesson_number
  JOIN bai_kiem_tra AS quiz
    ON quiz.lesson_id = lesson.id
   AND quiz.kind = 'lesson'
),
quiz_offsets AS (
  SELECT quiz.id AS quiz_id, COALESCE(max(question.position), 0) AS last_position
  FROM bai_kiem_tra AS quiz
  LEFT JOIN cau_hoi_kiem_tra AS question ON question.quiz_id = quiz.id
  GROUP BY quiz.id
)
INSERT INTO cau_hoi_kiem_tra (
  quiz_id, position, kind, prompt, options, correct_index,
  is_published, created_by, created_at
)
SELECT legacy.quiz_id,
       offsets.last_position + legacy.question_order,
       'single_choice',
       legacy.prompt_vi,
       ARRAY(SELECT jsonb_array_elements_text(legacy.options_zh)),
       legacy.correct_option_index,
       legacy.is_published,
       legacy.created_by,
       legacy.created_at
FROM legacy_questions AS legacy
JOIN quiz_offsets AS offsets ON offsets.quiz_id = legacy.quiz_id;

DROP TABLE bai_tap_hsk1;
DROP TABLE tien_do_bai_hsk1;

CREATE INDEX IF NOT EXISTS quiz_questions_published_idx
  ON cau_hoi_kiem_tra (quiz_id, position)
  WHERE is_published;

COMMIT;

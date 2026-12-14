BEGIN;

INSERT INTO khoa_hoc (slug, title, subtitle, hsk_level, position, is_published)
VALUES ('hsk-4', 'HSK 4', 'Trung cấp', 4, 4, true)
ON CONFLICT (slug) DO UPDATE SET is_published = true;

INSERT INTO bai_hoc (course_id, number, slug, title, title_zh, is_published)
SELECT c.id, v.number, c.slug || '-' || lpad(v.number::text, 2, '0'), v.title, v.title_zh, true
FROM khoa_hoc c
CROSS JOIN (VALUES
  (1, 'Chúng tôi đến Trung Quốc để học tập', '我们来中国学习了'),
  (2, 'Tôi đã thuê được một căn nhà phù hợp', '租到了合适的房子'),
  (3, 'Chỉ cần quét bằng điện thoại là được', '手机扫一下'),
  (4, 'Tôi rất vui vì có thể giúp bạn', '很高兴能帮助你'),
  (5, '“Không sợ cay” và “Sợ không cay”', '“不怕辣”和“怕不辣”'),
  (6, 'Tôi sẽ đi cùng bạn đi khám bệnh', '我陪你去看病'),
  (7, 'Học hỏi trong công việc', '在工作中学习'),
  (8, 'Hãy thư giãn khi đến lúc cần thư giãn', '该放松时就放松'),
  (9, 'Gặp được bạn, đúng lúc và thật hoàn hảo', '遇见你，刚刚好'),
  (10, 'Người phương Nam không hiểu cái lạnh của phương Bắc', '南方不懂北方的冷'),
  (11, 'Học không bao giờ là muộn', '活到老学到老'),
  (12, 'Gia đình hạnh phúc', '幸福的家庭'),
  (13, 'Những ngày tuyệt vời', '美好的日子'),
  (14, 'Phù hợp mới mua', '合适才买'),
  (15, 'Tôi đi phỏng vấn xin việc', '我去应聘了'),
  (16, 'Kế hoạch không theo kịp thay đổi', '计划赶不上变化'),
  (17, 'Vận động giúp tôi khỏe mạnh hơn', '运动让我更健康'),
  (18, 'Khoa học công nghệ thay đổi cuộc sống', '科技改变生活'),
  (19, 'Họ đều rất tuyệt vời', '他们都很棒'),
  (20, 'Xem không hết cũng đọc không xong', '看不完也读不完')
) AS v(number, title, title_zh)
WHERE c.slug = 'hsk-4'
ON CONFLICT (course_id, number) DO UPDATE
SET title = EXCLUDED.title, title_zh = EXCLUDED.title_zh, is_published = true;

COMMIT;

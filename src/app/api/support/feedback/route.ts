import { feedbackPage, isFeedbackCategory } from '../../../../data/support';
import { checkJsonMutation, privateJson } from '../../../../lib/adminAccess';
import { getSessionUser } from '../../../../lib/auth';
import { getPool } from '../../../../lib/db';
import { addFeedback, parseSupportMessage } from '../../../../lib/support';

export async function POST(request: Request) {
  const invalid = checkJsonMutation(request);
  if (invalid) return invalid;
  const user = await getSessionUser();
  if (!user) return privateJson({ error: 'Vui lòng đăng nhập để gửi góp ý.' }, 401);

  const body = await request.json().catch(() => null);
  const input = parseSupportMessage(body);
  if (!input || !isFeedbackCategory(body.category)) {
    return privateJson({ error: 'Vui lòng chọn nhóm và nhập nội dung góp ý hợp lệ.' }, 400);
  }
  const rating = body.rating ?? null;
  if (rating !== null && (!Number.isInteger(rating) || rating < 1 || rating > 5)) {
    return privateJson({ error: 'Điểm đánh giá phải từ 1 đến 5.' }, 400);
  }
  const pool = getPool();
  if (!pool) return privateJson({ error: 'Dịch vụ góp ý chưa sẵn sàng.' }, 503);
  try {
    await addFeedback(pool, user.id, {
      ...input, category: body.category, rating, page: feedbackPage(body.page),
    });
    return privateJson({ ok: true });
  } catch (error) {
    console.error('[support] Không lưu được góp ý:', error);
    return privateJson({ error: 'Chưa gửi được góp ý. Vui lòng thử lại.' }, 500);
  }
}

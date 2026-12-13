import { getPool } from './db';

export type ReadingItem = {
	id: number;
	hskLevel: number;
	slug: string;
	title: string;
	titleZh: string | null;
	passageZh: string;
	pinyin: string;
	translationVi: string;
	importantVocabulary: { hanzi: string; pinyin: string; meaningVi: string }[];
	imageUrl: string | null;
	estMinutes: number;
	isPublished: boolean;
};

export async function getReadingsFromDB(): Promise<ReadingItem[]> {
	const pool = getPool();
	if (!pool) return [];

	try {
		const result = await pool.query(
			`SELECT r.id, c.hsk_level AS "hskLevel", r.slug, r.title_vi AS title,
							r.title_zh AS "titleZh", r.passage_zh AS "passageZh", r.pinyin,
							r.translation_vi AS "translationVi", r.important_vocabulary AS "importantVocabulary",
							r.image_url AS "imageUrl", r.est_minutes AS "estMinutes", r.is_published AS "isPublished"
			 FROM bai_doc r
			 JOIN khoa_hoc c ON c.id = r.course_id
			 WHERE r.is_published = true
			 ORDER BY c.hsk_level ASC, r.id ASC`,
		);

		return result.rows;
	} catch (error) {
		console.error('[readingsRepo] Không thể tải bài đọc từ database:', error);
		return [];
	}
}

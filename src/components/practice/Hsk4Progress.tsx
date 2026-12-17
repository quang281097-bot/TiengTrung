'use client';

import { hsk4LessonNumbers } from '../../data/hsk4Catalog';
import { useCourseProgress } from '../dashboard/CourseProgress';
import Icon from '../ui/Icon';
import styles from './Hsk4Lesson.module.css';

export default function Hsk4Progress({ lessonNumber }: { lessonNumber?: number }) {
  const { lessons, status } = useCourseProgress();
  const completed = (number: number) => lessons.has(`hsk-4:${number}`);
  if (lessonNumber) {
    return completed(lessonNumber) ? <span className={styles.completed}>
      <Icon name="check" size={16} /> Đã hoàn thành
    </span> : null;
  }
  if (status === 'error') return <p role="status">Chưa tải được tiến độ tài khoản.</p>;
  if (status !== 'ready') return null;
  return <p className={styles.completed}>Đã hoàn thành {hsk4LessonNumbers.filter(completed).length}/{hsk4LessonNumbers.length} bài</p>;
}

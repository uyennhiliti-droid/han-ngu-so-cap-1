import { LessonData } from '../types';
import { LESSONS_16_20 } from './lessons16_20';
import { LESSONS_21_25 } from './lessons21_25';
import { LESSONS_26_30 } from './lessons26_30';

type LessonCollection = Record<number, LessonData> | LessonData[];

function toLessonRecord(data: LessonCollection): Record<number, LessonData> {
  if (Array.isArray(data)) {
    return data.reduce<Record<number, LessonData>>((acc, lesson) => {
      acc[lesson.id] = lesson;
      return acc;
    }, {});
  }
  return data;
}

export const ALL_LESSONS: Record<number, LessonData> = {
  ...toLessonRecord(LESSONS_16_20),
  ...toLessonRecord(LESSONS_21_25),
  ...toLessonRecord(LESSONS_26_30),
};

export const LESSON_IDS: number[] = Object.keys(ALL_LESSONS)
  .map(Number)
  .sort((a, b) => a - b);

export const DEFAULT_PDF_OFFSETS = {
  comp: 19, // Tổng hợp 1: Trang 1 sách = Trang 20 PDF
  listen: 15, // Nghe 1: Trang 1 sách = Trang 16 PDF
  speak: 13, // Khẩu ngữ 1: Trang 1 sách = Trang 14 PDF
  rw: 13, // Đọc viết 1: Trang 1 sách = Trang 14 PDF
};

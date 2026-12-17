export type BookKey = "comp" | "listen" | "speak" | "rw";

export interface BookMapItem {
  bookKey: BookKey;
  book: string;
  lessonLabel: string;
  pages: string;
}

export interface VocabItem {
  hanzi: string;
  pinyin: string;
  pos?: string;
  meaning: string;
}

export interface DialogueLine {
  speaker?: string;
  hanzi: string;
  pinyin: string;
  meaning?: string;
}

export interface LessonTextSection {
  id: string;
  title: string;
  vocab: VocabItem[];
  contextNote?: string;
  lines: DialogueLine[];
  questions: string[];
}

export interface GrammarNote {
  title: string;
  pattern?: string;
  explanation: string;
  examples: { hanzi: string; pinyin: string; meaning: string }[];
}

export interface HanziSection {
  radicals: { radical: string; name: string; examples: string }[];
  combinations: { radical: string; parts: string; examples: string }[];
  practiceChars: string[];
}

export interface DailyExpression {
  hanzi: string;
  pinyin: string;
  meaning: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface LessonData {
  id: number;
  title: string;
  pinyin: string;
  subtitle: string;
  showPinyinDefault: boolean;
  bookMap: BookMapItem[];
  texts: LessonTextSection[];
  supplementaryVocab?: VocabItem[];
  grammar: GrammarNote[];
  hanzi: HanziSection;
  dailyExpressions: DailyExpression[];
  exercises: QuizQuestion[];
}
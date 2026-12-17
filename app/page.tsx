'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ALL_LESSONS, DEFAULT_PDF_OFFSETS, LESSON_IDS } from './data';
import { BookKey, LessonData } from './types';

// ============================================================================
// 1. INDEXEDDB HELPERS (Lưu trữ cục bộ 4 sách PDF & Kho Audio MP3)
// ============================================================================
const DB_NAME = 'HanyuCleanAppDB_v5';
const STORE_AUDIOS = 'audios';
const STORE_PDFS = 'pdfs';

type LearningTabKey =
  | 'overview'
  | 'comp'
  | 'listen'
  | 'speak'
  | 'rw'
  | 'grammar';

interface StoredPdfEntry {
  name: string;
  blob: Blob;
}

interface AudioTrackItem {
  name: string;
  url: string;
}

interface CustomVocabNote {
  id: string;
  lessonId: number;
  hanzi: string;
  pinyin: string;
  meaning: string;
}

interface SavedQuote {
  lessonId: number;
  hanzi: string;
  pinyin: string;
  meaning: string;
}

interface WebkitEntry {
  isFile: boolean;
  isDirectory: boolean;
  name: string;
  file?: (
    success: (file: File) => void,
    error?: (err: unknown) => void
  ) => void;
  createReader?: () => {
    readEntries: (
      success: (entries: WebkitEntry[]) => void,
      error?: (err: unknown) => void
    ) => void;
  };
}

function openAppDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_AUDIOS)) {
        db.createObjectStore(STORE_AUDIOS);
      }
      if (!db.objectStoreNames.contains(STORE_PDFS)) {
        db.createObjectStore(STORE_PDFS);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveToDB<T>(storeName: string, key: string, value: T) {
  const db = await openAppDB();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function deleteFromDB(storeName: string, key: string) {
  const db = await openAppDB();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function clearStoreInDB(storeName: string) {
  const db = await openAppDB();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getAllFromDB<T>(storeName: string): Promise<Record<string, T>> {
  const db = await openAppDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const keysReq = store.getAllKeys();
    const valsReq = store.getAll();
    tx.oncomplete = () => {
      const out: Record<string, T> = {};
      keysReq.result.forEach((k, idx) => {
        out[String(k)] = valsReq.result[idx] as T;
      });
      resolve(out);
    };
    tx.onerror = () => reject(tx.error);
  });
}

async function collectFilesFromEntry(
  entry: WebkitEntry,
  prefix = ''
): Promise<{ path: string; file: File }[]> {
  if (entry.isFile && entry.file) {
    return new Promise((resolve) => {
      entry.file!(
        (file) => resolve([{ path: `${prefix}${file.name}`, file }]),
        () => resolve([])
      );
    });
  }
  if (entry.isDirectory && entry.createReader) {
    const reader = entry.createReader();
    const allEntries: WebkitEntry[] = [];
    while (true) {
      const batch = await new Promise<WebkitEntry[]>((resolve) => {
        reader.readEntries(
          (entries) => resolve(entries),
          () => resolve([])
        );
      });
      if (batch.length === 0) break;
      allEntries.push(...batch);
    }
    const nested = await Promise.all(
      allEntries.map((child) =>
        collectFilesFromEntry(child, `${prefix}${entry.name}/`)
      )
    );
    return nested.flat();
  }
  return [];
}

function parsePageRange(
  pagesStr: string
): { start: number; end: number } | null {
  const nums = pagesStr.match(/\d+/g);
  if (!nums || nums.length === 0) return null;
  const start = parseInt(nums[0], 10);
  const end = nums.length > 1 ? parseInt(nums[1], 10) : start;
  return { start, end };
}

function detectBookKeyFromFilename(filename: string): BookKey | null {
  const lower = filename.toLowerCase();
  if (lower.includes('综合') || lower.includes('comp')) return 'comp';
  if (lower.includes('听力') || lower.includes('listen')) return 'listen';
  if (lower.includes('口语') || lower.includes('speak')) return 'speak';
  if (lower.includes('读写') || lower.includes('read') || lower.includes('rw'))
    return 'rw';
  return null;
}

function detectSectionBookKey(section: {
  id?: string;
  title?: string;
  bookKey?: BookKey;
}): BookKey {
  if (section.bookKey) return section.bookKey;
  const combined = `${section.id || ''} ${section.title || ''}`.toLowerCase();
  if (
    combined.includes('listen') ||
    combined.includes('听力') ||
    combined.includes('nghe')
  ) {
    return 'listen';
  }
  if (
    combined.includes('speak') ||
    combined.includes('口语') ||
    combined.includes('khẩu ngữ') ||
    combined.includes('khau ngu')
  ) {
    return 'speak';
  }
  if (
    combined.includes('rw') ||
    combined.includes('read') ||
    combined.includes('读写') ||
    combined.includes('đọc viết') ||
    combined.includes('doc viet')
  ) {
    return 'rw';
  }
  return 'comp';
}

function matchesBookAudio(trackName: string, bookKey: BookKey): boolean {
  const lower = trackName.toLowerCase();
  if (bookKey === 'comp') {
    return (
      lower.includes('comp') ||
      lower.includes('综合') ||
      lower.includes('tonghop') ||
      lower.includes('tổng hợp')
    );
  }
  if (bookKey === 'listen') {
    return (
      lower.includes('listen') ||
      lower.includes('听力') ||
      lower.includes('nghe')
    );
  }
  if (bookKey === 'speak') {
    return (
      lower.includes('speak') ||
      lower.includes('口语') ||
      lower.includes('khaungu') ||
      lower.includes('khẩu ngữ')
    );
  }
  if (bookKey === 'rw') {
    return (
      lower.includes('rw') ||
      lower.includes('read') ||
      lower.includes('writ') ||
      lower.includes('读写') ||
      lower.includes('docviet') ||
      lower.includes('đọc viết')
    );
  }
  return false;
}
// Bảng ánh xạ số thứ tự file Audio của cuốn Khẩu ngữ 1 (初级口语1) theo từng bài
const SPEAKING_AUDIO_TRACK_RANGES: Record<
  number,
  { start: number; end: number }
> = {
  16: { start: 89, end: 93 },
  17: { start: 94, end: 98 },
  18: { start: 99, end: 103 },
  19: { start: 104, end: 108 },
  20: { start: 109, end: 113 },
  21: { start: 114, end: 118 },
  22: { start: 119, end: 123 },
  23: { start: 124, end: 128 },
};

function matchesSpeakingTrackRange(
  trackPath: string,
  lessonId: number
): boolean {
  const range = SPEAKING_AUDIO_TRACK_RANGES[lessonId];
  if (!range) return false;

  // Bỏ qua nếu file thuộc rõ ràng về 3 cuốn còn lại (Tổng hợp, Nghe, Đọc viết)
  const belongsToOtherBook =
    matchesBookAudio(trackPath, 'comp') ||
    matchesBookAudio(trackPath, 'listen') ||
    matchesBookAudio(trackPath, 'rw');
  if (belongsToOtherBook) return false;

  // Chỉ lấy tên file cuối cùng (bỏ tên thư mục cha như "口语1/" để tránh dính số "1")
  const baseName = trackPath.split('/').pop() || trackPath;
  const numbersInName = (baseName.match(/\d+/g) || []).map((n) =>
    parseInt(n, 10)
  );

  return numbersInName.some((num) => num >= range.start && num <= range.end);
}
const BOOK_META: Record<
  BookKey,
  { short: string; fullTitle: string; badge: string }
> = {
  comp: {
    short: 'Tổng hợp 1',
    fullTitle: 'Tổng hợp 1 (初级综合1)',
    badge: 'bg-blue-100 text-blue-800',
  },
  listen: {
    short: 'Nghe 1',
    fullTitle: 'Nghe 1 (初级听力1)',
    badge: 'bg-emerald-100 text-emerald-800',
  },
  speak: {
    short: 'Khẩu ngữ 1',
    fullTitle: 'Khẩu ngữ 1 (初级口语1)',
    badge: 'bg-amber-100 text-amber-800',
  },
  rw: {
    short: 'Đọc viết 1',
    fullTitle: 'Đọc viết 1 (初级读写1)',
    badge: 'bg-purple-100 text-purple-800',
  },
};

const ALL_BOOK_KEYS: BookKey[] = ['comp', 'listen', 'speak', 'rw'];

const LEARNING_TABS: { id: LearningTabKey; step: string; label: string }[] = [
  { id: 'overview', step: 'Bước 1', label: 'Bản đồ 4 Sách' },
  { id: 'comp', step: 'Bước 2', label: 'Tổng hợp 1' },
  { id: 'listen', step: 'Bước 3', label: 'Nghe 1' },
  { id: 'speak', step: 'Bước 4', label: 'Khẩu ngữ 1' },
  { id: 'rw', step: 'Bước 5', label: 'Đọc viết 1' },
  { id: 'grammar', step: 'Bước 6', label: 'Ngữ pháp & Luyện tập' },
];

// ============================================================================
// 2. COMPONENT TRÌNH PHÁT AUDIO LIÊN TỤC (CONTINUOUS PLAYLIST) CHO TỪNG TAB
// ============================================================================
function ContinuousAudioPlaylist({
  lessonId,
  bookKey,
  allAudioFiles,
  onOpenAudioManager,
}: {
  lessonId: number;
  bookKey: BookKey;
  allAudioFiles: AudioTrackItem[];
  onOpenAudioManager: () => void;
}) {
  const [scope, setScope] = useState<'book' | 'lesson' | 'all'>('book');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [autoNext, setAutoNext] = useState<boolean>(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldAutoPlayNextRef = useRef<boolean>(false);

  const lessonRegex = useMemo(
    () => new RegExp(`(^|\\D)0?${lessonId}(\\D|$)`),
    [lessonId]
  );

  const lessonTracks = useMemo(
    () =>
      allAudioFiles
        .filter((f) => lessonRegex.test(f.name))
        .sort((a, b) =>
          a.name.localeCompare(b.name, undefined, { numeric: true })
        ),
    [allAudioFiles, lessonRegex]
  );

  const bookTracks = useMemo(() => {
    if (bookKey === 'speak') {
      const byTrackRange = allAudioFiles
        .filter((f) => matchesSpeakingTrackRange(f.name, lessonId))
        .sort((a, b) =>
          a.name.localeCompare(b.name, undefined, { numeric: true })
        );
      if (byTrackRange.length > 0) return byTrackRange;
    }
    return lessonTracks.filter((f) => matchesBookAudio(f.name, bookKey));
  }, [allAudioFiles, lessonTracks, bookKey, lessonId]);

  // Tự động chọn phạm vi thông minh: ưu tiên đúng Sách + Bài -> nếu không có tên sách thì lấy cả Bài -> nếu không có số bài thì lấy toàn kho
  useEffect(() => {
    if (bookTracks.length > 0) {
      setScope('book');
    } else if (lessonTracks.length > 0) {
      setScope('lesson');
    } else {
      setScope('all');
    }
    setCurrentIndex(0);
    setIsPlaying(false);
    shouldAutoPlayNextRef.current = false;
  }, [lessonId, bookKey, bookTracks.length, lessonTracks.length]);

  const tracks = useMemo(() => {
    if (scope === 'book' && bookTracks.length > 0) return bookTracks;
    if (scope === 'lesson' && lessonTracks.length > 0) return lessonTracks;
    return allAudioFiles;
  }, [scope, bookTracks, lessonTracks, allAudioFiles]);

  const safeIndex =
    tracks.length > 0 ? Math.min(currentIndex, tracks.length - 1) : 0;
  const activeTrack = tracks[safeIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, safeIndex]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el || !activeTrack) return;
    if (shouldAutoPlayNextRef.current) {
      shouldAutoPlayNextRef.current = false;
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [safeIndex, activeTrack]);

  const playTrackAt = (idx: number) => {
    if (idx < 0 || idx >= tracks.length) return;
    if (idx === safeIndex && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
      return;
    }
    shouldAutoPlayNextRef.current = true;
    setCurrentIndex(idx);
  };

  const togglePlayPause = () => {
    const el = audioRef.current;
    if (!el || !activeTrack) return;
    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleTrackEnded = () => {
    if (autoNext && safeIndex < tracks.length - 1) {
      shouldAutoPlayNextRef.current = true;
      setCurrentIndex(safeIndex + 1);
    } else {
      setIsPlaying(false);
    }
  };

  if (allAudioFiles.length === 0) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/60 p-4">
        <div className="text-xs text-emerald-950">
          <strong>🎧 Chưa nạp kho Audio cho {BOOK_META[bookKey].short}:</strong>{' '}
          Nạp thư mục MP3 để nghe liền mạch toàn bộ các track của bài này.
        </div>
        <button
          type="button"
          onClick={onOpenAudioManager}
          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
        >
          + Nạp thư mục Audio ngay
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wide text-emerald-700">
            🎧 Danh sách nghe liền mạch · {BOOK_META[bookKey].short} (Bài{' '}
            {lessonId})
          </span>
          <p className="mt-0.5 truncate text-sm font-bold text-slate-900">
            {activeTrack ? `Đang chọn: ${activeTrack.name}` : 'Chưa có track'}
          </p>
        </div>

        {/* Bộ lọc phạm vi Audio */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          {bookTracks.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setScope('book');
                setCurrentIndex(0);
              }}
              className={`rounded-lg px-2.5 py-1 font-semibold ${
                scope === 'book'
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {BOOK_META[bookKey].short} ({bookTracks.length})
            </button>
          )}
          {lessonTracks.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setScope('lesson');
                setCurrentIndex(0);
              }}
              className={`rounded-lg px-2.5 py-1 font-semibold ${
                scope === 'lesson'
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              Cả Bài {lessonId} ({lessonTracks.length})
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setScope('all');
              setCurrentIndex(0);
            }}
            className={`rounded-lg px-2.5 py-1 font-semibold ${
              scope === 'all'
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            Toàn kho ({allAudioFiles.length})
          </button>
        </div>
      </div>

      {/* Thanh điều khiển phát liền mạch */}
      {activeTrack && (
        <div className="mt-3 space-y-2.5 rounded-xl bg-slate-50 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => playTrackAt(safeIndex - 1)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40"
              >
                ⏮ Trước
              </button>
              <button
                type="button"
                onClick={togglePlayPause}
                className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
              >
                {isPlaying ? '⏸ Tạm dừng' : '▶ Phát liền mạch'}
              </button>
              <button
                type="button"
                disabled={safeIndex >= tracks.length - 1}
                onClick={() => playTrackAt(safeIndex + 1)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40"
              >
                Tiếp ⏭
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={autoNext}
                  onChange={(e) => setAutoNext(e.target.checked)}
                  className="rounded text-emerald-600"
                />
                <span>🔁 Tự chuyển bài kế</span>
              </label>

              <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5">
                {[0.75, 1, 1.25].map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setPlaybackRate(rate)}
                    className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${
                      playbackRate === rate
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          <audio
            ref={audioRef}
            controls
            src={activeTrack.url}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={handleTrackEnded}
            className="h-9 w-full"
          />
        </div>
      )}

      {/* Danh sách các track bên dưới */}
      <div className="mt-3 max-h-44 space-y-1 overflow-y-auto pr-1">
        {tracks.map((track, idx) => {
          const active = idx === safeIndex;
          return (
            <button
              key={`${track.name}-${idx}`}
              type="button"
              onClick={() => playTrackAt(idx)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-xs transition ${
                active
                  ? 'bg-emerald-50 font-bold text-emerald-900 ring-1 ring-emerald-300'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="truncate">
                {active && isPlaying ? '🔊 ' : `${idx + 1}. `}
                {track.name}
              </span>
              <span className="ml-2 shrink-0 text-[11px] text-emerald-700">
                {active ? (isPlaying ? 'Đang phát' : 'Đang chọn') : 'Phát'}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 3. COMPONENT Ô ĐIỀN TỰ TẬP VIẾT CHỮ HÁN (田字格 - HTML5 CANVAS)
// ============================================================================
function HanziWritingPad({ chars }: { chars: string[] }) {
  const [selectedChar, setSelectedChar] = useState<string>(chars[0] || '汉');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    setSelectedChar(chars[0] || '汉');
  }, [chars]);

  const drawGridAndGuide = (charToDraw: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    ctx.save();
    ctx.strokeStyle = '#fca5a5';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(size / 2, 0);
    ctx.lineTo(size / 2, size);
    ctx.moveTo(0, size / 2);
    ctx.lineTo(size, size / 2);
    ctx.moveTo(0, 0);
    ctx.lineTo(size, size);
    ctx.moveTo(size, 0);
    ctx.lineTo(0, size);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.font = `bold ${Math.floor(
      size * 0.72
    )}px "Noto Serif SC", "Songti SC", "SimSun", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(charToDraw, size / 2, size / 2 + 6);
    ctx.restore();
  };

  useEffect(() => {
    drawGridAndGuide(selectedChar);
  }, [selectedChar]);

  const getCoords = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startStroke = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    isDrawingRef.current = true;
    const { x, y } = getCoords(e);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const moveStroke = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    if (!isDrawingRef.current) return;
    if ('touches' in e) e.preventDefault();
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endStroke = () => {
    isDrawingRef.current = false;
  };

  return (
    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold text-slate-700">
          Chọn chữ Hán để tập viết trong ô điền tự (田字格):
        </p>
        <button
          type="button"
          onClick={() => drawGridAndGuide(selectedChar)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          🧹 Xóa nét viết lại
        </button>
      </div>

      <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
        <div className="flex flex-wrap gap-2 sm:max-w-xs">
          {chars.map((ch, idx) => {
            const active = ch === selectedChar;
            return (
              <button
                key={`${ch}-${idx}`}
                type="button"
                onClick={() => setSelectedChar(ch)}
                className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 text-2xl font-bold transition ${
                  active
                    ? 'border-red-600 bg-red-600 text-white shadow-sm'
                    : 'border-dashed border-red-300 bg-white text-slate-900 hover:border-red-500'
                }`}
              >
                {ch}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col items-center">
          <canvas
            ref={canvasRef}
            width={220}
            height={220}
            onMouseDown={startStroke}
            onMouseMove={moveStroke}
            onMouseUp={endStroke}
            onMouseLeave={endStroke}
            onTouchStart={startStroke}
            onTouchMove={moveStroke}
            onTouchEnd={endStroke}
            className="cursor-crosshair touch-none rounded-xl border-2 border-red-400 bg-white shadow-sm"
          />
          <span className="mt-1.5 text-[11px] text-slate-500">
            Dùng chuột hoặc ngón tay tô theo nét chữ mẫu
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. ỨNG DỤNG CHÍNH: PHÁT TRIỂN HÁN NGỮ - SƠ CẤP 1 (BÀI 16–30)
// ============================================================================
export default function HanyuLearningApp() {
  const [selectedLessonId, setSelectedLessonId] = useState<number>(
    LESSON_IDS[0] || 16
  );
  const [activeTab, setActiveTab] = useState<LearningTabKey>('overview');

  const lesson: LessonData =
    ALL_LESSONS[selectedLessonId] || ALL_LESSONS[LESSON_IDS[0]];

  // Quy tắc sư phạm: Bài 16–20 hiện Pinyin mặc định; Bài 21–30 ẩn Pinyin mặc định
  const defaultPinyinForLesson =
    lesson.id >= 21 ? false : lesson.showPinyinDefault;
  const [showPinyin, setShowPinyin] = useState<boolean>(defaultPinyinForLesson);
  const [revealedLines, setRevealedLines] = useState<Record<string, boolean>>(
    {}
  );

  // Tiến độ học tập
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [masteredWords, setMasteredWords] = useState<Record<string, boolean>>(
    {}
  );

  // Ngăn kéo công cụ trên cùng: PDF | Audio | Note cá nhân | Câu tủ
  const [activeDrawer, setActiveDrawer] = useState<
    'none' | 'pdf' | 'audio' | 'notes' | 'quotes'
  >('none');
  const [savedSentences, setSavedSentences] = useState<SavedQuote[]>([]);
  const [lessonNotes, setLessonNotes] = useState<Record<number, string>>({});
  const [customVocabNotes, setCustomVocabNotes] = useState<CustomVocabNote[]>(
    []
  );
  const [noteScope, setNoteScope] = useState<'current' | 'all'>('current');

  // Form thêm từ vựng cá nhân
  const [newWordHanzi, setNewWordHanzi] = useState('');
  const [newWordPinyin, setNewWordPinyin] = useState('');
  const [newWordMeaning, setNewWordMeaning] = useState('');

  // Flashcard & Luyện tập
  const [vocabIndex, setVocabIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [vocabDrillAnswers, setVocabDrillAnswers] = useState<
    Record<number, number>
  >({});
  const [vocabDrillSeed, setVocabDrillSeed] = useState<number>(0);

  // Quản lý 4 file sách PDF & Trình đọc trực tiếp
  const [pdfOffsets, setPdfOffsets] =
    useState<Record<BookKey, number>>(DEFAULT_PDF_OFFSETS);
  const [pdfBooks, setPdfBooks] = useState<
    Partial<Record<BookKey, { name: string; url: string }>>
  >({});
  const [activePdfViewer, setActivePdfViewer] = useState<{
    bookKey: BookKey;
    bookTitle: string;
    lessonLabel: string;
    bookPages: string;
    pdfStart: number;
    pdfEnd: number;
    url: string;
    reloadTick: number;
  } | null>(null);

  // Modal Preview In A4 (cho từng cuốn riêng lẻ hoặc in gộp cả 4 cuốn)
  const [printPreviewScope, setPrintPreviewScope] = useState<
    'all' | BookKey | null
  >(null);

  const singlePdfInputRef = useRef<HTMLInputElement | null>(null);
  const batchPdfInputRef = useRef<HTMLInputElement | null>(null);
  const pendingBookKeyRef = useRef<{
    bookKey: BookKey;
    autoOpenRange?: {
      bookTitle: string;
      lessonLabel: string;
      bookPages: string;
      pdfStart: number;
      pdfEnd: number;
    };
  } | null>(null);
  const pdfReaderSectionRef = useRef<HTMLDivElement | null>(null);

  // Quản lý Audio MP3
  const [audioFiles, setAudioFiles] = useState<AudioTrackItem[]>([]);
  const [isDraggingAudio, setIsDraggingAudio] = useState(false);
  const audioFolderInputRef = useRef<HTMLInputElement | null>(null);
  const audioFilesInputRef = useRef<HTMLInputElement | null>(null);

  const [statusToast, setStatusToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setStatusToast(msg);
    setTimeout(() => setStatusToast(null), 3800);
  };

  useEffect(() => {
    try {
      const savedOffsets = localStorage.getItem('hanyu_v5_offsets');
      if (savedOffsets)
        setPdfOffsets({ ...DEFAULT_PDF_OFFSETS, ...JSON.parse(savedOffsets) });

      const savedDone = localStorage.getItem('hanyu_v5_completed');
      if (savedDone) setCompletedLessons(JSON.parse(savedDone));

      const savedMastered = localStorage.getItem('hanyu_v5_mastered');
      if (savedMastered) setMasteredWords(JSON.parse(savedMastered));

      const savedQuotes = localStorage.getItem('hanyu_v5_saved_quotes');
      if (savedQuotes) setSavedSentences(JSON.parse(savedQuotes));

      const savedNotes = localStorage.getItem('hanyu_v5_lesson_notes');
      if (savedNotes) setLessonNotes(JSON.parse(savedNotes));

      const savedCustomVocab = localStorage.getItem('hanyu_v5_custom_vocab');
      if (savedCustomVocab) setCustomVocabNotes(JSON.parse(savedCustomVocab));
    } catch {
      // ignore storage errors
    }

    getAllFromDB<Blob>(STORE_AUDIOS)
      .then((map) => {
        const list = Object.entries(map)
          .map(([name, blob]) => ({
            name,
            url: URL.createObjectURL(blob),
          }))
          .sort((a, b) =>
            a.name.localeCompare(b.name, undefined, { numeric: true })
          );
        setAudioFiles(list);
      })
      .catch(() => {});

    getAllFromDB<StoredPdfEntry>(STORE_PDFS)
      .then((map) => {
        const loaded: Partial<Record<BookKey, { name: string; url: string }>> =
          {};
        ALL_BOOK_KEYS.forEach((bk) => {
          const entry = map[bk];
          if (entry && entry.blob) {
            loaded[bk] = {
              name: entry.name,
              url: URL.createObjectURL(entry.blob),
            };
          }
        });
        setPdfBooks(loaded);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setShowPinyin(lesson.id >= 21 ? false : lesson.showPinyinDefault);
    setRevealedLines({});
    setVocabIndex(0);
    setCardFlipped(false);
    setQuizAnswers({});
    setVocabDrillAnswers({});
  }, [selectedLessonId, lesson.id, lesson.showPinyinDefault]);

  const loadedPdfCount = useMemo(
    () => ALL_BOOK_KEYS.filter((k) => Boolean(pdfBooks[k])).length,
    [pdfBooks]
  );

  // Phân tách các phần bài khóa theo từng cuốn sách (comp | listen | speak | rw)
  const sectionsByBook = useMemo(() => {
    const grouped: Record<BookKey, LessonData['texts']> = {
      comp: [],
      listen: [],
      speak: [],
      rw: [],
    };
    lesson.texts.forEach((sec) => {
      const bk = detectSectionBookKey(
        sec as { id?: string; title?: string; bookKey?: BookKey }
      );
      grouped[bk].push(sec);
    });
    return grouped;
  }, [lesson]);

  // Từ vựng theo từng cuốn sách & Toàn bài
  const vocabByBook = useMemo(() => {
    const out: Record<BookKey, LessonData['texts'][number]['vocab']> = {
      comp: [
        ...sectionsByBook.comp.flatMap((s) => s.vocab),
        ...(lesson.supplementaryVocab || []),
      ],
      listen: sectionsByBook.listen.flatMap((s) => s.vocab),
      speak: sectionsByBook.speak.flatMap((s) => s.vocab),
      rw: sectionsByBook.rw.flatMap((s) => s.vocab),
    };
    return out;
  }, [sectionsByBook, lesson.supplementaryVocab]);

  const allLessonVocab = useMemo(() => {
    const list = lesson.texts.flatMap((t) => t.vocab);
    if (lesson.supplementaryVocab) list.push(...lesson.supplementaryVocab);
    return list;
  }, [lesson]);

  // Tự sinh 6 câu hỏi luyện trí nhớ từ mới
  const vocabDrillQuestions = useMemo(() => {
    if (allLessonVocab.length < 4) return [];
    const pool = [...allLessonVocab];
    const shift = (vocabDrillSeed * 3) % pool.length;
    const rotated = [...pool.slice(shift), ...pool.slice(0, shift)].slice(0, 6);

    return rotated.map((target, qIdx) => {
      const distractors = pool
        .filter((item) => item.hanzi !== target.hanzi)
        .sort(
          (a, b) => ((a.hanzi.charCodeAt(0) + qIdx + vocabDrillSeed) % 7) - 3
        )
        .slice(0, 3);

      const combined = [target, ...distractors].sort(
        (a, b) => ((a.meaning.length + qIdx + vocabDrillSeed) % 5) - 2
      );
      const answerIndex = combined.findIndex(
        (item) => item.hanzi === target.hanzi
      );

      return {
        hanzi: target.hanzi,
        pinyin: target.pinyin,
        options: combined.map((c) => c.meaning),
        answerIndex: answerIndex >= 0 ? answerIndex : 0,
      };
    });
  }, [allLessonVocab, vocabDrillSeed]);

  const updateOffset = (bookKey: BookKey, newOffset: number) => {
    const safeVal = Number.isFinite(newOffset) ? newOffset : 0;
    const updated = { ...pdfOffsets, [bookKey]: safeVal };
    setPdfOffsets(updated);
    localStorage.setItem('hanyu_v5_offsets', JSON.stringify(updated));
  };

  // Quản lý nạp PDF
  const triggerSelectSinglePdf = (
    bookKey: BookKey,
    autoOpenRange?: {
      bookTitle: string;
      lessonLabel: string;
      bookPages: string;
      pdfStart: number;
      pdfEnd: number;
    }
  ) => {
    pendingBookKeyRef.current = { bookKey, autoOpenRange };
    if (singlePdfInputRef.current) {
      singlePdfInputRef.current.value = '';
      singlePdfInputRef.current.click();
    }
  };

  const handleSinglePdfChange = (files: FileList | null) => {
    const pending = pendingBookKeyRef.current;
    if (!files || files.length === 0 || !pending) return;
    const file = files[0];
    const { bookKey, autoOpenRange } = pending;

    const url = URL.createObjectURL(file);
    setPdfBooks((prev) => ({
      ...prev,
      [bookKey]: { name: file.name, url },
    }));
    notify(`Đã nạp sách ${BOOK_META[bookKey].short}: ${file.name}`);

    if (autoOpenRange) {
      openPdfReader({
        bookKey,
        url,
        ...autoOpenRange,
      });
    }

    saveToDB<StoredPdfEntry>(STORE_PDFS, bookKey, {
      name: file.name,
      blob: file,
    }).catch(() => {});
  };

  const handleBatchPdfChange = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    let matchedCount = 0;
    const updates: Partial<Record<BookKey, { name: string; url: string }>> = {};

    for (const file of Array.from(files)) {
      const detected = detectBookKeyFromFilename(file.name);
      if (detected) {
        updates[detected] = { name: file.name, url: URL.createObjectURL(file) };
        matchedCount++;
        saveToDB<StoredPdfEntry>(STORE_PDFS, detected, {
          name: file.name,
          blob: file,
        }).catch(() => {});
      }
    }

    if (matchedCount > 0) {
      setPdfBooks((prev) => ({ ...prev, ...updates }));
      notify(`Đã tự khớp và nạp ${matchedCount} file sách PDF!`);
    } else {
      notify(
        'Không nhận diện được tên sách tự động, hãy chọn từng cuốn bên dưới.'
      );
      setActiveDrawer('pdf');
    }
  };

  const handleRemovePdf = async (bookKey: BookKey) => {
    await deleteFromDB(STORE_PDFS, bookKey).catch(() => {});
    setPdfBooks((prev) => {
      const copy = { ...prev };
      delete copy[bookKey];
      return copy;
    });
    if (activePdfViewer?.bookKey === bookKey) {
      setActivePdfViewer(null);
    }
    notify(`Đã gỡ file PDF của ${BOOK_META[bookKey].short}`);
  };

  const openPdfReader = (params: {
    bookKey: BookKey;
    bookTitle: string;
    lessonLabel: string;
    bookPages: string;
    pdfStart: number;
    pdfEnd: number;
    url: string;
  }) => {
    setActivePdfViewer((prev) => ({
      ...params,
      reloadTick: (prev?.reloadTick || 0) + 1,
    }));
    setTimeout(() => {
      pdfReaderSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 80);
  };

  // Nạp Audio MP3 (hiển thị ngay lập tức, lưu IndexedDB chạy ngầm)
  const ingestAudioEntries = (
    entries: { path: string; file: File }[],
    append = true
  ) => {
    const valid = entries.filter(
      ({ file }) =>
        file.type.startsWith('audio/') ||
        /\.(mp3|wav|m4a|ogg|aac)$/i.test(file.name)
    );

    if (valid.length === 0) {
      notify('Không tìm thấy file MP3/Audio nào trong mục vừa chọn.');
      return;
    }

    const mapped = valid.map(({ path, file }) => ({
      name: path,
      url: URL.createObjectURL(file),
    }));

    setAudioFiles((prev) => {
      const map = new Map(append ? prev.map((item) => [item.name, item]) : []);
      mapped.forEach((item) => map.set(item.name, item));
      return Array.from(map.values()).sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { numeric: true })
      );
    });

    notify(`Đã nạp ngay ${valid.length} file Audio!`);

    (async () => {
      for (const { path, file } of valid) {
        try {
          await saveToDB<Blob>(STORE_AUDIOS, path, file);
        } catch {
          break;
        }
      }
    })();
  };

  const handleUploadAudiosFromInput = (
    files: FileList | null,
    append = true
  ) => {
    if (!files || files.length === 0) return;
    const entries = Array.from(files).map((file) => ({
      path:
        (file as File & { webkitRelativePath?: string }).webkitRelativePath ||
        file.name,
      file,
    }));
    ingestAudioEntries(entries, append);
  };

  const handleDropAudioFolder = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingAudio(false);

    const rawItems = Array.from(e.dataTransfer.items || []);
    const entries = rawItems
      .map((item) =>
        (
          item as DataTransferItem & {
            webkitGetAsEntry?: () => WebkitEntry | null;
          }
        ).webkitGetAsEntry?.()
      )
      .filter(Boolean) as unknown as WebkitEntry[];

    if (entries.length > 0) {
      notify('Đang quét toàn bộ thư mục Audio...');
      const collected = (
        await Promise.all(entries.map((entry) => collectFilesFromEntry(entry)))
      ).flat();
      ingestAudioEntries(collected, true);
      return;
    }

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleUploadAudiosFromInput(e.dataTransfer.files, true);
    }
  };

  const handleClearAllAudios = async () => {
    await clearStoreInDB(STORE_AUDIOS).catch(() => {});
    setAudioFiles([]);
    notify('Đã xóa toàn bộ kho Audio.');
  };

  // Tiến độ & Chuyển tiếp liền mạch giữa 6 tab
  const markLessonCompleted = (id: number, complete = true) => {
    const next = complete
      ? Array.from(new Set([...completedLessons, id]))
      : completedLessons.filter((x) => x !== id);
    setCompletedLessons(next);
    localStorage.setItem('hanyu_v5_completed', JSON.stringify(next));
  };

  const goToTab = (tab: LearningTabKey) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishLessonAndNext = () => {
    markLessonCompleted(lesson.id, true);
    const currentIndex = LESSON_IDS.indexOf(lesson.id);
    if (currentIndex >= 0 && currentIndex < LESSON_IDS.length - 1) {
      const nextId = LESSON_IDS[currentIndex + 1];
      setSelectedLessonId(nextId);
      setActiveTab('overview');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      notify(`Đã hoàn thành Bài ${lesson.id}! Chuyển sang Bài ${nextId}.`);
    } else {
      notify(`Chúc mừng! Bạn đã hoàn thành Bài ${lesson.id}.`);
    }
  };

  // Note cá nhân & Từ điển riêng
  const updateCurrentLessonNote = (text: string) => {
    const updated = { ...lessonNotes, [lesson.id]: text };
    setLessonNotes(updated);
    localStorage.setItem('hanyu_v5_lesson_notes', JSON.stringify(updated));
  };

  const handleAddCustomVocab = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWordHanzi.trim() || !newWordMeaning.trim()) return;
    const entry: CustomVocabNote = {
      id: `${Date.now()}`,
      lessonId: lesson.id,
      hanzi: newWordHanzi.trim(),
      pinyin: newWordPinyin.trim(),
      meaning: newWordMeaning.trim(),
    };
    const next = [entry, ...customVocabNotes];
    setCustomVocabNotes(next);
    localStorage.setItem('hanyu_v5_custom_vocab', JSON.stringify(next));
    setNewWordHanzi('');
    setNewWordPinyin('');
    setNewWordMeaning('');
    notify(`Đã lưu từ "${entry.hanzi}" vào Từ điển riêng Bài ${lesson.id}!`);
  };

  const handleDeleteCustomVocab = (id: string) => {
    const next = customVocabNotes.filter((w) => w.id !== id);
    setCustomVocabNotes(next);
    localStorage.setItem('hanyu_v5_custom_vocab', JSON.stringify(next));
  };

  const handleExportNotesBackup = () => {
    const lines: string[] = [
      '==========================================================',
      'SỔ TAY GHI CHÚ & TỪ ĐIỂN CÁ NHÂN - PHÁT TRIỂN HÁN NGỮ 1',
      '==========================================================\n',
    ];

    LESSON_IDS.forEach((id) => {
      const noteText = lessonNotes[id];
      const words = customVocabNotes.filter((w) => w.lessonId === id);
      const quotes = savedSentences.filter((q) => q.lessonId === id);
      if (noteText || words.length > 0 || quotes.length > 0) {
        lines.push(`--- BÀI ${id}: ${ALL_LESSONS[id]?.title || ''} ---`);
        if (noteText) lines.push(`[Ghi chú bài học]\n${noteText}\n`);
        if (words.length > 0) {
          lines.push(`[Từ vựng & Giải thích riêng]`);
          words.forEach((w) =>
            lines.push(`  • ${w.hanzi} (${w.pinyin}): ${w.meaning}`)
          );
          lines.push('');
        }
        if (quotes.length > 0) {
          lines.push(`[Câu tủ đã lưu]`);
          quotes.forEach((q) =>
            lines.push(`  ★ ${q.hanzi} (${q.pinyin}) — ${q.meaning}`)
          );
          lines.push('');
        }
      }
    });

    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `So_Tay_Han_Ngu_Bai_16_30.txt`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Đã tải xuống file sao lưu Sổ tay cá nhân!');
  };

  const toggleSaveSentence = (
    hanzi: string,
    pinyin: string,
    meaning: string
  ) => {
    const exists = savedSentences.some((s) => s.hanzi === hanzi);
    const next = exists
      ? savedSentences.filter((s) => s.hanzi !== hanzi)
      : [{ lessonId: lesson.id, hanzi, pinyin, meaning }, ...savedSentences];
    setSavedSentences(next);
    localStorage.setItem('hanyu_v5_saved_quotes', JSON.stringify(next));
    notify(exists ? 'Đã bỏ khỏi Sổ tay câu tủ' : 'Đã lưu vào Sổ tay câu tủ!');
  };

  // Tải file phiếu A4 HTML về máy (luôn hoạt động kể cả trong iframe bị chặn lệnh in)
  const handleDownloadPrintableHtml = () => {
    const container = document.getElementById('a4-print-sheet-content');
    if (!container) return;
    const html = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>Phieu_Hoc_Tap_A4_Bai_${lesson.id}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: "Segoe UI", Arial, "Noto Serif SC", sans-serif; color: #111; line-height: 1.5; max-width: 800px; margin: 0 auto; padding: 16px; }
    table { width: 100%; border-collapse: collapse; margin: 8px 0 14px; font-size: 13px; }
    th, td { border: 1px solid #cbd5e1; padding: 5px 8px; text-align: left; }
    th { background: #f1f5f9; }
    .no-export { display: none !important; }
  </style>
</head>
<body onload="window.print()">
  ${container.innerHTML}
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Phieu_A4_Bai_${lesson.id}_${
      printPreviewScope === 'all' || !printPreviewScope
        ? '4_Sach'
        : printPreviewScope
    }.html`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Đã tải file phiếu in A4 (.html) — mở file này để in ngay!');
  };

  // Render nội dung 1 tab giáo trình (Tổng hợp 1 / Nghe 1 / Khẩu ngữ 1 / Đọc viết 1)
  const renderBookSkillTab = (
    bookKey: BookKey,
    nextTab: LearningTabKey,
    nextTabLabel: string
  ) => {
    const bookMapEntry = lesson.bookMap.find((b) => b.bookKey === bookKey);
    const range = bookMapEntry ? parsePageRange(bookMapEntry.pages) : null;
    const offset = pdfOffsets[bookKey] || 0;
    const pdfStart = range ? range.start + offset : 1;
    const pdfEnd = range ? range.end + offset : 1;
    const storedPdf = pdfBooks[bookKey];

    const sections = sectionsByBook[bookKey];
    const bookVocab = vocabByBook[bookKey];

    return (
      <div className="space-y-6">
        {/* 1. Thẻ định vị sách & mở đọc / preview in */}
        {bookMapEntry ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-md px-2.5 py-0.5 text-xs font-bold ${BOOK_META[bookKey].badge}`}
                >
                  {bookMapEntry.book}
                </span>
                <span className="text-xs font-semibold text-slate-600">
                  Sách in: <strong>{bookMapEntry.pages}</strong>
                  {range ? ` · File PDF: tr. ${pdfStart}–${pdfEnd}` : ''}
                </span>
              </div>
              <h3 className="mt-1.5 text-base font-bold text-slate-900">
                {bookMapEntry.lessonLabel}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPrintPreviewScope(bookKey)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                🖨️ Preview &amp; In phần này
              </button>
              {storedPdf ? (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('overview');
                    openPdfReader({
                      bookKey,
                      bookTitle: bookMapEntry.book,
                      lessonLabel: bookMapEntry.lessonLabel,
                      bookPages: bookMapEntry.pages,
                      pdfStart,
                      pdfEnd,
                      url: storedPdf.url,
                    });
                  }}
                  className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700"
                >
                  📖 Mở trang PDF ({pdfStart}–{pdfEnd})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveDrawer('pdf')}
                  className="rounded-lg border border-dashed border-red-300 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  + Nạp PDF {BOOK_META[bookKey].short}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
            Cuốn <strong>{BOOK_META[bookKey].fullTitle}</strong> kết thúc ở Bài
            23. Bạn có thể luyện các mẫu câu giao tiếp hằng ngày bên dưới rồi
            chuyển sang bước tiếp theo.
          </div>
        )}

        {/* 2. Trình phát Audio liền mạch riêng của cuốn sách này */}
        <ContinuousAudioPlaylist
          lessonId={lesson.id}
          bookKey={bookKey}
          allAudioFiles={audioFiles}
          onOpenAudioManager={() => setActiveDrawer('audio')}
        />

        {/* 3. Từ mới của phần học này */}
        {bookVocab.length > 0 && (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-3">
              <h3 className="text-sm font-bold text-slate-800">
                📌 Từ mới {BOOK_META[bookKey].short} ({bookVocab.length} từ)
              </h3>
              <button
                type="button"
                onClick={() => {
                  setNoteScope('current');
                  setActiveDrawer('notes');
                }}
                className="text-xs font-semibold text-purple-700 hover:underline"
              >
                + Thêm vào Từ điển riêng
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {bookVocab.map((v, i) => {
                const isMastered = Boolean(masteredWords[v.hanzi]);
                return (
                  <div
                    key={`${v.hanzi}-${i}`}
                    onClick={() => {
                      const next = {
                        ...masteredWords,
                        [v.hanzi]: !masteredWords[v.hanzi],
                      };
                      setMasteredWords(next);
                      localStorage.setItem(
                        'hanyu_v5_mastered',
                        JSON.stringify(next)
                      );
                    }}
                    title="Bấm để đánh dấu đã thuộc từ này"
                    className="flex cursor-pointer flex-wrap items-center justify-between gap-2 px-5 py-2.5 hover:bg-slate-50"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="w-6 text-xs text-slate-400">
                        {i + 1}.
                      </span>
                      <span className="text-lg font-bold text-slate-900">
                        {v.hanzi}
                      </span>
                      {showPinyin && (
                        <span className="text-sm font-medium text-red-600">
                          {v.pinyin}
                        </span>
                      )}
                      {v.pos && (
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-500">
                          {v.pos}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-slate-700">
                        {v.meaning}
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          isMastered ? 'text-emerald-600' : 'text-slate-300'
                        }`}
                      >
                        {isMastered ? '✓ Đã thuộc' : '○'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. Bài khóa / Hội thoại / Kịch bản nghe / Bài đọc */}
        {sections.length > 0 ? (
          <div className="space-y-5">
            {sections.map((section) => (
              <div
                key={section.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-base font-bold text-red-700">
                    {section.title}
                  </h3>
                  <span className="text-xs text-slate-400">
                    Bấm vào câu để bật/tắt Pinyin &amp; Dịch nghĩa
                  </span>
                </div>

                {section.contextNote && (
                  <p className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-xs italic text-amber-900">
                    （{section.contextNote}）
                  </p>
                )}

                <div className="space-y-3">
                  {section.lines.map((line, idx) => {
                    const lineKey = `${section.id}-${idx}`;
                    const isLineRevealed =
                      showPinyin || Boolean(revealedLines[lineKey]);
                    const isSaved = savedSentences.some(
                      (s) => s.hanzi === line.hanzi
                    );

                    return (
                      <div
                        key={lineKey}
                        onClick={() =>
                          setRevealedLines((prev) => ({
                            ...prev,
                            [lineKey]: !prev[lineKey],
                          }))
                        }
                        className="cursor-pointer rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 transition hover:border-red-200 hover:bg-red-50/30"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            {line.speaker && (
                              <span className="inline-block rounded bg-slate-200 px-2 py-0.5 text-xs font-bold text-slate-700">
                                {line.speaker}
                              </span>
                            )}
                            <p className="text-lg font-medium leading-relaxed text-slate-900">
                              {line.hanzi}
                            </p>
                            {isLineRevealed && (
                              <>
                                <p className="text-sm font-medium text-indigo-600">
                                  {line.pinyin}
                                </p>
                                {line.meaning && (
                                  <p className="text-xs text-slate-600">
                                    {line.meaning}
                                  </p>
                                )}
                              </>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSaveSentence(
                                line.hanzi,
                                line.pinyin,
                                line.meaning || ''
                              );
                            }}
                            title="Lưu câu vào Sổ tay câu tủ"
                            className="rounded-lg p-1.5 text-base hover:bg-white"
                          >
                            {isSaved ? '⭐' : '☆'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {section.questions.length > 0 && (
                  <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/60 p-3.5">
                    <h4 className="mb-1.5 text-xs font-bold text-blue-900">
                      ❓ 问题 (Câu hỏi đọc hiểu / nghe hiểu)
                    </h4>
                    <ol className="list-inside list-decimal space-y-1 text-sm text-blue-950">
                      {section.questions.map((q, qIdx) => (
                        <li key={qIdx}>{q}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600 shadow-sm">
            Bài khóa của phần <strong>{BOOK_META[bookKey].short}</strong> đang
            đồng bộ theo file sách PDF và danh sách Audio phía trên. Bạn có thể
            bấm <strong>📖 Mở trang PDF</strong> hoặc nghe trực tiếp trong trình
            phát Audio liền mạch.
          </div>
        )}

        {/* 5. Nội dung chuyên biệt từng cuốn: Câu giao tiếp cho Khẩu ngữ 1; Tập viết chữ Hán cho Đọc viết 1 */}
        {bookKey === 'speak' && lesson.dailyExpressions.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-base font-bold text-slate-900">
              💬 Câu giao tiếp hằng ngày (日常用语)
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {lesson.dailyExpressions.map((exp, idx) => {
                const isSaved = savedSentences.some(
                  (s) => s.hanzi === exp.hanzi
                );
                return (
                  <div
                    key={idx}
                    className="flex items-start justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <div>
                      <p className="text-base font-bold text-slate-900">
                        {exp.hanzi}
                      </p>
                      <p className="text-xs font-medium text-indigo-600">
                        {exp.pinyin}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        {exp.meaning}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        toggleSaveSentence(exp.hanzi, exp.pinyin, exp.meaning)
                      }
                      className="rounded-lg p-1.5 text-base hover:bg-white"
                    >
                      {isSaved ? '⭐' : '☆'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {bookKey === 'rw' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-bold text-slate-900">
              ✍️ Học viết chữ Hán &amp; Bộ thủ (学写汉字)
            </h3>

            {lesson.hanzi.radicals.length > 0 && (
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {lesson.hanzi.radicals.map((r, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-indigo-50/70 p-3 text-xs"
                  >
                    <span className="text-lg font-bold text-indigo-700">
                      {r.radical}
                    </span>{' '}
                    <span className="font-semibold text-slate-700">
                      ({r.name})
                    </span>
                    <p className="mt-1 text-slate-600">Ví dụ: {r.examples}</p>
                  </div>
                ))}
              </div>
            )}

            {lesson.hanzi.combinations.length > 0 && (
              <div className="mt-3 space-y-1.5 text-xs text-slate-700">
                {lesson.hanzi.combinations.map((c, idx) => (
                  <div key={idx} className="rounded-lg bg-slate-50 p-2.5">
                    <strong>Bộ {c.radical}:</strong> {c.parts} →{' '}
                    <span className="font-bold text-slate-900">
                      {c.examples}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {lesson.hanzi.practiceChars.length > 0 && (
              <HanziWritingPad chars={lesson.hanzi.practiceChars} />
            )}
          </div>
        )}

        {/* 6. Nút chuyển tiếp liền mạch sang tab kế tiếp */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => goToTab(nextTab)}
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-red-700"
          >
            Hoàn thành {BOOK_META[bookKey].short} &amp; Sang {nextTabLabel} →
          </button>
        </div>
      </div>
    );
  };

  const currentCard = allLessonVocab[vocabIndex] || allLessonVocab[0];
  const currentLessonCustomVocab = customVocabNotes.filter(
    (w) => w.lessonId === lesson.id
  );
  const displayedCustomVocab =
    noteScope === 'current' ? currentLessonCustomVocab : customVocabNotes;

  // Dữ liệu phục vụ Khung Preview In A4 (cho từng cuốn hoặc cả 4 cuốn)
  const previewBooksList = useMemo(() => {
    if (!printPreviewScope || printPreviewScope === 'all')
      return lesson.bookMap;
    return lesson.bookMap.filter((b) => b.bookKey === printPreviewScope);
  }, [lesson.bookMap, printPreviewScope]);

  const previewTextsList = useMemo(() => {
    if (!printPreviewScope || printPreviewScope === 'all') return lesson.texts;
    return sectionsByBook[printPreviewScope];
  }, [lesson.texts, sectionsByBook, printPreviewScope]);

  const previewVocabList = useMemo(() => {
    if (!printPreviewScope || printPreviewScope === 'all')
      return allLessonVocab;
    return vocabByBook[printPreviewScope];
  }, [allLessonVocab, vocabByBook, printPreviewScope]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* CSS chuyên dụng cho lệnh In A4 */}
      <style>{`
        @media print {
          @page { size: A4; margin: 12mm; }
          body * { visibility: hidden; }
          #a4-print-sheet-content, #a4-print-sheet-content * { visibility: visible; }
          #a4-print-sheet-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            padding: 0 !important;
            margin: 0 !important;
            box-shadow: none !important;
          }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Hidden file inputs */}
      <input
        ref={singlePdfInputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => handleSinglePdfChange(e.target.files)}
      />
      <input
        ref={batchPdfInputRef}
        type="file"
        accept="application/pdf,.pdf"
        multiple
        className="hidden"
        onChange={(e) => handleBatchPdfChange(e.target.files)}
      />
      <input
        ref={audioFolderInputRef}
        type="file"
        // @ts-expect-error webkitdirectory is supported in Chromium/Safari
        webkitdirectory="true"
        directory="true"
        multiple
        className="hidden"
        onChange={(e) => {
          handleUploadAudiosFromInput(e.target.files, false);
          e.target.value = '';
        }}
      />
      <input
        ref={audioFilesInputRef}
        type="file"
        accept="audio/*,.mp3,.wav,.m4a,.ogg"
        multiple
        className="hidden"
        onChange={(e) => {
          handleUploadAudiosFromInput(e.target.files, true);
          e.target.value = '';
        }}
      />

      {/* Toast thông báo */}
      {statusToast && (
        <div className="no-print fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl">
          {statusToast}
        </div>
      )}

      {/* =================================================================== */}
      {/* HEADER (Sách PDF & Kho Audio đặt cạnh nhau ở ngay thanh trên cùng)   */}
      {/* =================================================================== */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-lg font-bold text-white shadow-sm">
              汉
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 sm:text-lg">
                发展汉语 · Sơ Cấp 1 (Bài 16–30)
              </h1>
              <p className="text-xs text-slate-500">
                Tiến độ: {completedLessons.length}/{LESSON_IDS.length} bài hoàn
                thành
              </p>
            </div>
          </div>

          {/* Thanh công cụ chức năng */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() =>
                setActiveDrawer(activeDrawer === 'pdf' ? 'none' : 'pdf')
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                activeDrawer === 'pdf'
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : loadedPdfCount === 4
                  ? 'border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100'
                  : 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100'
              }`}
            >
              <span>📚</span>
              Sách PDF ({loadedPdfCount}/4)
            </button>

            <button
              onClick={() =>
                setActiveDrawer(activeDrawer === 'audio' ? 'none' : 'audio')
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                activeDrawer === 'audio'
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              <span>🎧</span>
              Kho Audio ({audioFiles.length})
            </button>

            <button
              onClick={() => setPrintPreviewScope('all')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
            >
              <span>🖨️</span>
              In phiếu A4
            </button>

            <button
              onClick={() =>
                setActiveDrawer(activeDrawer === 'notes' ? 'none' : 'notes')
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                activeDrawer === 'notes'
                  ? 'border-purple-600 bg-purple-600 text-white'
                  : 'border-purple-200 bg-purple-50 text-purple-800 hover:bg-purple-100'
              }`}
            >
              <span>📒</span>
              Note cá nhân ({customVocabNotes.length})
            </button>

            <button
              onClick={() =>
                setActiveDrawer(activeDrawer === 'quotes' ? 'none' : 'quotes')
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                activeDrawer === 'quotes'
                  ? 'border-amber-500 bg-amber-500 text-white'
                  : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
              }`}
            >
              <span>⭐</span>
              Câu tủ ({savedSentences.length})
            </button>
          </div>
        </div>

        {/* Thanh chọn bài học (Bài 16 -> Bài 30) */}
        <div className="border-t border-slate-100 bg-slate-50/80">
          <div className="mx-auto flex max-w-6xl items-center gap-1.5 overflow-x-auto px-4 py-2">
            {LESSON_IDS.map((id) => {
              const active = id === lesson.id;
              const done = completedLessons.includes(id);
              return (
                <button
                  key={id}
                  onClick={() => setSelectedLessonId(id)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-red-300'
                  }`}
                >
                  <span>Bài {id}</span>
                  {done && <span>✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* =================================================================== */}
      {/* NGĂN KÉO 1: QUẢN LÝ 4 FILE SÁCH PDF                                 */}
      {/* =================================================================== */}
      {activeDrawer === 'pdf' && (
        <div className="no-print border-b border-blue-200 bg-blue-50/95 px-4 py-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-blue-950">
                  📚 Kho 4 file sách PDF giáo trình ({loadedPdfCount}/4 cuốn đã
                  nạp)
                </h3>
                <p className="text-xs text-blue-800">
                  Nạp một lần duy nhất — trình duyệt tự lưu vĩnh viễn để mở đọc
                  và xem trước khi in.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (batchPdfInputRef.current) {
                      batchPdfInputRef.current.value = '';
                      batchPdfInputRef.current.click();
                    }
                  }}
                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  ⚡ Chọn nhanh nhiều file PDF
                </button>
                <button
                  onClick={() => setActiveDrawer('none')}
                  className="rounded-lg border border-blue-300 bg-white px-3 py-1.5 text-xs font-medium text-blue-800 hover:bg-blue-100"
                >
                  Đóng
                </button>
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {ALL_BOOK_KEYS.map((bk) => {
                const loaded = pdfBooks[bk];
                return (
                  <div
                    key={bk}
                    className="flex flex-col justify-between rounded-xl border border-blue-200 bg-white p-3 shadow-sm"
                  >
                    <div>
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-[11px] font-bold ${BOOK_META[bk].badge}`}
                      >
                        {BOOK_META[bk].fullTitle}
                      </span>
                      <p className="mt-2 truncate text-xs font-medium text-slate-700">
                        {loaded ? `✓ ${loaded.name}` : 'Chưa nạp file PDF'}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-1.5">
                      <button
                        onClick={() => triggerSelectSinglePdf(bk)}
                        className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                      >
                        {loaded ? 'Đổi file' : '+ Chọn file PDF'}
                      </button>
                      {loaded && (
                        <button
                          onClick={() => handleRemovePdf(bk)}
                          className="rounded-lg border border-red-200 bg-red-50 px-2 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
                        >
                          Xóa
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* NGĂN KÉO 2: QUẢN LÝ KHO AUDIO MP3 (NẰM NGAY CẠNH KHO SÁCH PDF)      */}
      {/* =================================================================== */}
      {activeDrawer === 'audio' && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDraggingAudio(true);
          }}
          onDragLeave={() => setIsDraggingAudio(false)}
          onDrop={handleDropAudioFolder}
          className={`no-print border-b border-emerald-200 px-4 py-4 transition ${
            isDraggingAudio ? 'bg-emerald-100' : 'bg-emerald-50/95'
          }`}
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-emerald-950">
                  🎧 Kho Audio MP3 đồng bộ ({audioFiles.length} file đã nạp)
                </h3>
                <p className="text-xs text-emerald-800">
                  Kéo &amp; thả <strong>nguyên thư mục Audio</strong> vào vùng
                  xanh này, hoặc bấm chọn file/thư mục — hệ thống tự phân bổ vào
                  từng tab Tổng hợp / Nghe / Khẩu ngữ / Đọc viết.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => audioFilesInputRef.current?.click()}
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  + Chọn nhiều file MP3
                </button>
                <button
                  onClick={() => audioFolderInputRef.current?.click()}
                  className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                >
                  📂 Chọn thư mục MP3
                </button>
                {audioFiles.length > 0 && (
                  <button
                    onClick={handleClearAllAudios}
                    className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100"
                  >
                    Xóa kho
                  </button>
                )}
                <button
                  onClick={() => setActiveDrawer('none')}
                  className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-medium text-emerald-800 hover:bg-emerald-100"
                >
                  Đóng
                </button>
              </div>
            </div>

            <div className="mt-3 rounded-xl border-2 border-dashed border-emerald-300 bg-white/80 p-3 text-center text-xs text-emerald-900">
              📥 Kéo &amp; thả nguyên thư mục chứa file nghe vào đây (hỗ trợ
              quét cả thư mục con bên trong).
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* NGĂN KÉO 3: NOTE CÁ NHÂN & TỪ ĐIỂN GIẢI THÍCH RIÊNG                 */}
      {/* =================================================================== */}
      {activeDrawer === 'notes' && (
        <div className="no-print border-b border-purple-200 bg-purple-50/95 px-4 py-5">
          <div className="mx-auto max-w-6xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-purple-950">
                  📒 Trang Note cá nhân &amp; Từ điển giải thích riêng
                </h3>
                <p className="text-xs text-purple-800">
                  Tự động lưu trên trình duyệt và tự động đính kèm khi bạn bấm
                  In phiếu A4.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportNotesBackup}
                  className="rounded-lg bg-purple-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-purple-800"
                >
                  💾 Xuất file sao lưu (.txt)
                </button>
                <button
                  onClick={() => setActiveDrawer('none')}
                  className="rounded-lg border border-purple-300 bg-white px-3 py-1.5 text-xs font-medium text-purple-800 hover:bg-purple-100"
                >
                  Đóng
                </button>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-xl border border-purple-200 bg-white p-4 shadow-sm">
                <label className="mb-1.5 block text-xs font-bold text-purple-900">
                  ✍️ Ghi chú ngữ pháp, cấu trúc &amp; mẹo nhớ (Bài {lesson.id}):
                </label>
                <textarea
                  rows={5}
                  value={lessonNotes[lesson.id] || ''}
                  onChange={(e) => updateCurrentLessonNote(e.target.value)}
                  placeholder={`Ghi lại lưu ý riêng của bạn cho Bài ${lesson.id} (${lesson.title})...`}
                  className="w-full rounded-lg border border-slate-300 p-2.5 text-sm text-slate-900 focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-purple-200 bg-white p-4 shadow-sm">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-900">
                    📖 Từ điển cá nhân ({displayedCustomVocab.length} từ)
                  </span>
                  <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setNoteScope('current')}
                      className={`rounded-md px-2 py-0.5 font-semibold ${
                        noteScope === 'current'
                          ? 'bg-purple-600 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      Bài {lesson.id} ({currentLessonCustomVocab.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setNoteScope('all')}
                      className={`rounded-md px-2 py-0.5 font-semibold ${
                        noteScope === 'all'
                          ? 'bg-purple-600 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      Tất cả ({customVocabNotes.length})
                    </button>
                  </div>
                </div>

                <form
                  onSubmit={handleAddCustomVocab}
                  className="grid grid-cols-12 gap-1.5"
                >
                  <input
                    type="text"
                    placeholder="Chữ Hán*"
                    value={newWordHanzi}
                    onChange={(e) => setNewWordHanzi(e.target.value)}
                    className="col-span-3 rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Pinyin"
                    value={newWordPinyin}
                    onChange={(e) => setNewWordPinyin(e.target.value)}
                    className="col-span-3 rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Nghĩa / Giải thích riêng*"
                    value={newWordMeaning}
                    onChange={(e) => setNewWordMeaning(e.target.value)}
                    className="col-span-4 rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                  />
                  <button
                    type="submit"
                    className="col-span-2 rounded-lg bg-purple-600 px-2 py-1.5 text-xs font-bold text-white hover:bg-purple-700"
                  >
                    + Lưu
                  </button>
                </form>

                <div className="mt-3 max-h-36 space-y-1.5 overflow-y-auto">
                  {displayedCustomVocab.length === 0 ? (
                    <p className="py-3 text-center text-xs text-slate-400">
                      Chưa có từ nào trong mục này. Nhập chữ Hán và nghĩa ở trên
                      để lưu.
                    </p>
                  ) : (
                    displayedCustomVocab.map((w) => (
                      <div
                        key={w.id}
                        className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs"
                      >
                        <div>
                          <span className="mr-1.5 rounded bg-purple-100 px-1.5 py-0.5 text-[10px] font-bold text-purple-800">
                            B.{w.lessonId}
                          </span>
                          <strong className="text-sm text-slate-900">
                            {w.hanzi}
                          </strong>{' '}
                          {w.pinyin && (
                            <span className="text-indigo-600">
                              ({w.pinyin})
                            </span>
                          )}
                          : <span className="text-slate-700">{w.meaning}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteCustomVocab(w.id)}
                          className="text-red-500 hover:underline"
                        >
                          Xóa
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* NGĂN KÉO 4: SỔ TAY CÂU TỦ                                           */}
      {/* =================================================================== */}
      {activeDrawer === 'quotes' && (
        <div className="no-print border-b border-amber-200 bg-amber-50/95 px-4 py-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-sm font-bold text-amber-900">
                ⭐ Sổ tay câu giao tiếp đã lưu ({savedSentences.length})
              </h3>
              <button
                onClick={() => setActiveDrawer('none')}
                className="text-xs font-medium text-amber-700 underline"
              >
                Đóng
              </button>
            </div>
            {savedSentences.length === 0 ? (
              <p className="text-xs text-amber-800">
                Chưa có câu nào. Bấm biểu tượng ngôi sao (☆) cạnh câu hội thoại
                hoặc câu giao tiếp để lưu vào đây.
              </p>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2">
                {savedSentences.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between rounded-lg bg-white p-2.5 shadow-sm"
                  >
                    <div>
                      <span className="inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                        Bài {item.lessonId}
                      </span>
                      <p className="mt-1 font-medium text-slate-900">
                        {item.hanzi}
                      </p>
                      <p className="text-xs text-slate-500">{item.pinyin}</p>
                      <p className="text-xs text-slate-700">{item.meaning}</p>
                    </div>
                    <button
                      onClick={() =>
                        toggleSaveSentence(
                          item.hanzi,
                          item.pinyin,
                          item.meaning
                        )
                      }
                      className="text-xs text-red-600 hover:underline"
                    >
                      Xóa
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL PREVIEW IN PHIẾU A4 (TỪNG CUỐN HOẶC GỘP 4 CUỐN)               */}
      {/* =================================================================== */}
      {printPreviewScope && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-3 sm:p-6">
          <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            {/* Thanh điều khiển của Preview In */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-900 px-4 py-3 text-white">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="mr-1 font-bold text-amber-400">
                  🖨️ Xem trước bản in A4:
                </span>
                <button
                  type="button"
                  onClick={() => setPrintPreviewScope('all')}
                  className={`rounded-lg px-2.5 py-1 font-semibold ${
                    printPreviewScope === 'all'
                      ? 'bg-red-600 text-white'
                      : 'bg-white/15 text-slate-200 hover:bg-white/25'
                  }`}
                >
                  Gộp cả 4 cuốn
                </button>
                {lesson.bookMap.map((b) => (
                  <button
                    key={b.bookKey}
                    type="button"
                    onClick={() => setPrintPreviewScope(b.bookKey)}
                    className={`rounded-lg px-2.5 py-1 font-semibold ${
                      printPreviewScope === b.bookKey
                        ? 'bg-red-600 text-white'
                        : 'bg-white/15 text-slate-200 hover:bg-white/25'
                    }`}
                  >
                    {BOOK_META[b.bookKey].short}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  🖨️ In ngay (A4)
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPrintableHtml}
                  className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25"
                >
                  ⬇️ Tải file in (.html)
                </button>
                <button
                  type="button"
                  onClick={() => setPrintPreviewScope(null)}
                  className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700"
                >
                  ✕ Đóng
                </button>
              </div>
            </div>

            {/* Nội dung phiếu A4 xem trước */}
            <div className="overflow-y-auto bg-slate-100 p-4 sm:p-6">
              <div
                id="a4-print-sheet-content"
                className="mx-auto max-w-[760px] rounded-xl bg-white p-6 text-slate-900 shadow-sm sm:p-8"
              >
                <div className="border-b-2 border-red-600 pb-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-xl font-bold text-red-700">
                      第 {lesson.id} 课：{lesson.title}
                    </h2>
                    <span className="text-xs font-bold uppercase text-slate-500">
                      {printPreviewScope === 'all'
                        ? 'Phiếu học tập gộp 4 giáo trình'
                        : `Phiếu riêng: ${BOOK_META[printPreviewScope].fullTitle}`}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {lesson.pinyin} · {lesson.subtitle}
                  </p>
                </div>

                {/* 1. Đối chiếu trang sách & PDF */}
                <div className="mt-4">
                  <h3 className="mb-1.5 border-l-4 border-red-600 bg-slate-100 px-2.5 py-1 text-xs font-bold uppercase text-slate-800">
                    I. Vị trí trang sách in &amp; File PDF
                  </h3>
                  <ul className="list-inside list-disc space-y-1 text-xs text-slate-700">
                    {previewBooksList.map((b) => {
                      const range = parsePageRange(b.pages);
                      const offset = pdfOffsets[b.bookKey] || 0;
                      const pdfStart = range ? range.start + offset : 1;
                      const pdfEnd = range ? range.end + offset : 1;
                      return (
                        <li key={b.bookKey}>
                          <strong>{b.book}:</strong> {b.lessonLabel} — Sách{' '}
                          <strong>{b.pages}</strong>
                          {range ? ` (PDF tr. ${pdfStart}–${pdfEnd})` : ''}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Nếu xem trước 1 cuốn cụ thể và đã nạp PDF -> hiển thị luôn khung xem trang PDF của cuốn đó */}
                {printPreviewScope !== 'all' && pdfBooks[printPreviewScope] && (
                  <div className="no-export mt-3 rounded-xl border border-blue-200 bg-blue-50/50 p-3">
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-bold text-blue-900">
                        📄 Xem trước trang sách gốc PDF (
                        {BOOK_META[printPreviewScope].short}):
                      </span>
                      {(() => {
                        const b = previewBooksList[0];
                        const r = b ? parsePageRange(b.pages) : null;
                        const pStart = r
                          ? r.start + (pdfOffsets[printPreviewScope] || 0)
                          : 1;
                        return (
                          <a
                            href={`${
                              pdfBooks[printPreviewScope]!.url
                            }#page=${pStart}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-blue-700 underline"
                          >
                            ↗ Mở file PDF gốc để in trang scan
                          </a>
                        );
                      })()}
                    </div>
                    {(() => {
                      const b = previewBooksList[0];
                      const r = b ? parsePageRange(b.pages) : null;
                      const pStart = r
                        ? r.start + (pdfOffsets[printPreviewScope] || 0)
                        : 1;
                      return (
                        <iframe
                          src={`${
                            pdfBooks[printPreviewScope]!.url
                          }#page=${pStart}`}
                          title="PDF Print Preview"
                          className="h-72 w-full rounded border border-slate-300 bg-white"
                        />
                      );
                    })()}
                  </div>
                )}

                {/* 2. Bảng từ mới */}
                {previewVocabList.length > 0 && (
                  <div className="mt-4">
                    <h3 className="mb-1.5 border-l-4 border-red-600 bg-slate-100 px-2.5 py-1 text-xs font-bold uppercase text-slate-800">
                      II. Từ mới ({previewVocabList.length} từ)
                    </h3>
                    <table className="w-full border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50">
                          <th className="w-10 border border-slate-300 px-2 py-1 text-center">
                            STT
                          </th>
                          <th className="w-24 border border-slate-300 px-2 py-1">
                            Chữ Hán
                          </th>
                          <th className="w-28 border border-slate-300 px-2 py-1">
                            Pinyin
                          </th>
                          <th className="w-14 border border-slate-300 px-2 py-1 text-center">
                            Loại
                          </th>
                          <th className="border border-slate-300 px-2 py-1">
                            Nghĩa tiếng Việt
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {previewVocabList.map((v, i) => (
                          <tr key={`${v.hanzi}-${i}`}>
                            <td className="border border-slate-300 px-2 py-1 text-center">
                              {i + 1}
                            </td>
                            <td className="border border-slate-300 px-2 py-1 text-sm font-bold">
                              {v.hanzi}
                            </td>
                            <td className="border border-slate-300 px-2 py-1">
                              {v.pinyin}
                            </td>
                            <td className="border border-slate-300 px-2 py-1 text-center">
                              {v.pos || ''}
                            </td>
                            <td className="border border-slate-300 px-2 py-1">
                              {v.meaning}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* 3. Bài khóa & Hội thoại */}
                {previewTextsList.length > 0 && (
                  <div className="mt-4">
                    <h3 className="mb-1.5 border-l-4 border-red-600 bg-slate-100 px-2.5 py-1 text-xs font-bold uppercase text-slate-800">
                      III. Bài khóa &amp; Hội thoại
                    </h3>
                    <div className="space-y-3">
                      {previewTextsList.map((sec) => (
                        <div
                          key={sec.id}
                          className="rounded border border-slate-200 p-3"
                        >
                          <h4 className="mb-1.5 text-xs font-bold text-red-700">
                            {sec.title}
                          </h4>
                          <div className="space-y-1.5">
                            {sec.lines.map((l, idx) => (
                              <div
                                key={idx}
                                className="border-b border-dashed border-slate-200 pb-1 last:border-b-0"
                              >
                                <p className="text-sm font-semibold text-slate-900">
                                  {l.speaker ? `${l.speaker}: ` : ''}
                                  {l.hanzi}
                                </p>
                                {showPinyin && (
                                  <p className="text-[11px] text-indigo-700">
                                    {l.pinyin}
                                  </p>
                                )}
                                {l.meaning && (
                                  <p className="text-[11px] text-slate-600">
                                    {l.meaning}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. Ngữ pháp & Ô điền tự (khi in gộp hoặc in Đọc viết) */}
                {(printPreviewScope === 'all' || printPreviewScope === 'rw') &&
                  lesson.hanzi.practiceChars.length > 0 && (
                    <div className="mt-4">
                      <h3 className="mb-2 border-l-4 border-red-600 bg-slate-100 px-2.5 py-1 text-xs font-bold uppercase text-slate-800">
                        IV. Ô điền tự tập viết chữ Hán
                      </h3>
                      <div className="space-y-1.5">
                        {lesson.hanzi.practiceChars.map((ch, idx) => (
                          <div key={idx} className="flex items-center gap-1.5">
                            <div className="flex h-10 w-10 items-center justify-center border border-slate-400 bg-slate-50 text-xl font-bold">
                              {ch}
                            </div>
                            <div className="flex h-10 w-10 items-center justify-center border border-slate-400 text-xl text-slate-300">
                              {ch}
                            </div>
                            {[0, 1, 2, 3, 4, 5].map((box) => (
                              <div
                                key={box}
                                className="h-10 w-10 border border-slate-400 bg-white"
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                {printPreviewScope === 'all' && (
                  <>
                    <div className="mt-4">
                      <h3 className="mb-1.5 border-l-4 border-red-600 bg-slate-100 px-2.5 py-1 text-xs font-bold uppercase text-slate-800">
                        V. Chú thích ngữ pháp &amp; Bài tập
                      </h3>
                      <div className="space-y-2 text-xs">
                        {lesson.grammar.map((g, idx) => (
                          <div
                            key={idx}
                            className="rounded border border-slate-200 p-2.5"
                          >
                            <strong>{g.title}</strong>{' '}
                            {g.pattern && (
                              <span className="rounded bg-red-50 px-1.5 py-0.5 font-mono font-bold text-red-700">
                                {g.pattern}
                              </span>
                            )}
                            <p className="mt-1 text-slate-700">
                              {g.explanation}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {(lessonNotes[lesson.id] ||
                      currentLessonCustomVocab.length > 0) && (
                      <div className="mt-4">
                        <h3 className="mb-1.5 border-l-4 border-purple-600 bg-purple-50 px-2.5 py-1 text-xs font-bold uppercase text-purple-900">
                          VI. Ghi chú &amp; Từ điển cá nhân (Bài {lesson.id})
                        </h3>
                        {lessonNotes[lesson.id] && (
                          <p className="whitespace-pre-wrap rounded border border-purple-200 p-2.5 text-xs text-slate-800">
                            {lessonNotes[lesson.id]}
                          </p>
                        )}
                        {currentLessonCustomVocab.length > 0 && (
                          <ul className="mt-2 list-inside list-disc text-xs text-slate-700">
                            {currentLessonCustomVocab.map((w) => (
                              <li key={w.id}>
                                <strong>{w.hanzi}</strong> ({w.pinyin}):{' '}
                                {w.meaning}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MAIN CONTENT                                                        */}
      {/* =================================================================== */}
      <main className="no-print mx-auto max-w-6xl px-4 py-6">
        {/* Banner tiêu đề bài học */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-700">
                第 {lesson.id} 课
              </span>
              <span className="text-xs font-medium text-slate-500">
                {lesson.subtitle}
              </span>
              {lesson.id >= 21 && (
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                  Chặng chữ Hán thuần túy (Ẩn Pinyin mặc định)
                </span>
              )}
            </div>
            <h2 className="mt-1.5 text-2xl font-bold text-slate-900 sm:text-3xl">
              {lesson.title}
            </h2>
            {showPinyin && (
              <p className="mt-0.5 text-sm font-medium text-slate-500">
                {lesson.pinyin}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setShowPinyin(!showPinyin)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                showPinyin
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              <span>{showPinyin ? '👁️' : '🙈'}</span>
              {showPinyin ? 'Đang hiện Pinyin' : 'Đang ẩn Pinyin'}
            </button>

            <button
              onClick={() =>
                markLessonCompleted(
                  lesson.id,
                  !completedLessons.includes(lesson.id)
                )
              }
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                completedLessons.includes(lesson.id)
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <span>✓</span>
              {completedLessons.includes(lesson.id)
                ? 'Đã hoàn thành bài'
                : 'Đánh dấu đã học'}
            </button>
          </div>
        </div>

        {/* 6 TABS LỘ TRÌNH HỌC LIỀN MẠCH: Bản đồ -> Tổng hợp -> Nghe -> Khẩu ngữ -> Đọc viết -> Ngữ pháp & Luyện tập */}
        <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {LEARNING_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center rounded-xl px-2.5 py-2.5 text-center transition ${
                  active
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-red-300 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`text-[10px] font-semibold uppercase ${
                    active ? 'text-red-100' : 'text-slate-400'
                  }`}
                >
                  {tab.step}
                </span>
                <span className="mt-0.5 text-xs font-bold sm:text-[13px]">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* ================================================================= */}
        {/* TAB 1: BẢN ĐỒ 4 GIÁO TRÌNH, PREVIEW IN TỪNG CUỐN & ĐỌC PDF        */}
        {/* ================================================================= */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    📚 Bản đồ 4 giáo trình đồng bộ (Bài {lesson.id})
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Xem trước &amp; in riêng từng cuốn hoặc mở đọc trực tiếp
                    đúng trang PDF của bài.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setPrintPreviewScope('all')}
                    className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    🖨️ Preview &amp; In gộp 4 cuốn (A4)
                  </button>
                  <button
                    onClick={() => setActiveDrawer('pdf')}
                    className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                  >
                    ⚙️ Nạp PDF ({loadedPdfCount}/4)
                  </button>
                  <button
                    onClick={() => setActiveDrawer('audio')}
                    className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                  >
                    🎧 Nạp Audio ({audioFiles.length})
                  </button>
                </div>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {lesson.bookMap.map((item) => {
                  const range = parsePageRange(item.pages);
                  const offset = pdfOffsets[item.bookKey] || 0;
                  const pdfStart = range ? range.start + offset : 1;
                  const pdfEnd = range ? range.end + offset : 1;
                  const storedPdf = pdfBooks[item.bookKey];
                  const isCurrentlyReading =
                    activePdfViewer?.bookKey === item.bookKey &&
                    activePdfViewer?.pdfStart === pdfStart;

                  return (
                    <div
                      key={item.bookKey}
                      className={`flex flex-col justify-between rounded-xl border p-4 transition ${
                        isCurrentlyReading
                          ? 'border-red-400 bg-red-50/30 ring-1 ring-red-200'
                          : 'border-slate-200 bg-slate-50/60'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-block rounded-md px-2 py-0.5 text-xs font-bold ${
                              BOOK_META[item.bookKey].badge
                            }`}
                          >
                            {item.book}
                          </span>
                          {storedPdf ? (
                            <span className="truncate text-[11px] font-medium text-emerald-700">
                              ✓ Đã nạp PDF
                            </span>
                          ) : (
                            <span className="text-[11px] text-slate-400">
                              Chưa có file PDF
                            </span>
                          )}
                        </div>

                        <p className="mt-2 text-sm font-semibold text-slate-900">
                          {item.lessonLabel}
                        </p>

                        <div className="mt-3 grid grid-cols-3 gap-2 rounded-lg border border-slate-200 bg-white p-2.5 text-center">
                          <div>
                            <span className="block text-[10px] uppercase text-slate-400">
                              Trang sách in
                            </span>
                            <span className="text-xs font-bold text-slate-800">
                              {item.pages}
                            </span>
                          </div>
                          <div>
                            <label className="block text-[10px] uppercase text-slate-400">
                              Lệch bìa (+)
                            </label>
                            <input
                              type="number"
                              value={offset}
                              onChange={(e) =>
                                updateOffset(
                                  item.bookKey,
                                  parseInt(e.target.value, 10)
                                )
                              }
                              className="mt-0.5 w-14 rounded border border-slate-300 px-1 py-0.5 text-center text-xs font-bold text-slate-900"
                            />
                          </div>
                          <div>
                            <span className="block text-[10px] uppercase text-slate-400">
                              Trang file PDF
                            </span>
                            <span className="text-xs font-bold text-red-600">
                              {range ? `tr. ${pdfStart}–${pdfEnd}` : '—'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Các nút thao tác trên từng thẻ sách: Preview In + Đọc PDF + Nạp/Đổi file */}
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPrintPreviewScope(item.bookKey)}
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
                        >
                          🖨️ Preview In
                        </button>

                        {storedPdf ? (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                openPdfReader({
                                  bookKey: item.bookKey,
                                  bookTitle: item.book,
                                  lessonLabel: item.lessonLabel,
                                  bookPages: item.pages,
                                  pdfStart,
                                  pdfEnd,
                                  url: storedPdf.url,
                                })
                              }
                              className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white shadow-sm hover:bg-red-700"
                            >
                              📖 Đọc PDF (tr. {pdfStart}–{pdfEnd})
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                triggerSelectSinglePdf(item.bookKey)
                              }
                              title={`Đổi file PDF (${storedPdf.name})`}
                              className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                            >
                              Đổi file
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              triggerSelectSinglePdf(item.bookKey, {
                                bookTitle: item.book,
                                lessonLabel: item.lessonLabel,
                                bookPages: item.pages,
                                pdfStart,
                                pdfEnd,
                              })
                            }
                            className="flex-1 rounded-lg border border-dashed border-red-300 bg-white px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-50"
                          >
                            + Nạp PDF cuốn này
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Trình đọc PDF trực tiếp */}
            {activePdfViewer && (
              <div
                ref={pdfReaderSectionRef}
                className="overflow-hidden rounded-2xl border-2 border-red-300 bg-white shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-900 px-4 py-3 text-white">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-red-600 px-2 py-0.5 text-xs font-bold">
                        {activePdfViewer.bookTitle}
                      </span>
                      <span className="text-sm font-bold">
                        {activePdfViewer.lessonLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">
                      Đang mở tại{' '}
                      <strong>Trang PDF {activePdfViewer.pdfStart}</strong>{' '}
                      (Phạm vi bài học:{' '}
                      <strong>
                        tr. {activePdfViewer.pdfStart}–{activePdfViewer.pdfEnd}
                      </strong>{' '}
                      · Sách in: {activePdfViewer.bookPages})
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setPrintPreviewScope(activePdfViewer.bookKey)
                      }
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      🖨️ Preview In cuốn này
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePdfViewer(null)}
                      className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700"
                    >
                      ✕ Đóng sách
                    </button>
                  </div>
                </div>

                <iframe
                  key={`${activePdfViewer.bookKey}-${activePdfViewer.pdfStart}-${activePdfViewer.reloadTick}`}
                  src={`${activePdfViewer.url}#page=${activePdfViewer.pdfStart}`}
                  title={activePdfViewer.lessonLabel}
                  className="h-[78vh] w-full bg-slate-100"
                />
              </div>
            )}

            {/* Nút chuyển tiếp sang Bước 2: Tổng hợp 1 */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => goToTab('comp')}
                className="rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-red-700"
              >
                Bắt đầu học Bước 2: Tổng hợp 1 →
              </button>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2 -> 5: TỔNG HỢP 1 / NGHE 1 / KHẨU NGỮ 1 / ĐỌC VIẾT 1         */}
        {/* ================================================================= */}
        {activeTab === 'comp' &&
          renderBookSkillTab('comp', 'listen', 'Bước 3: Nghe 1')}
        {activeTab === 'listen' &&
          renderBookSkillTab('listen', 'speak', 'Bước 4: Khẩu ngữ 1')}
        {activeTab === 'speak' &&
          renderBookSkillTab('speak', 'rw', 'Bước 5: Đọc viết 1')}
        {activeTab === 'rw' &&
          renderBookSkillTab('rw', 'grammar', 'Bước 6: Ngữ pháp & Luyện tập')}

        {/* ================================================================= */}
        {/* TAB 6: NGỮ PHÁP, FLASHCARD TỔNG HỢP & LUYỆN TẬP                   */}
        {/* ================================================================= */}
        {activeTab === 'grammar' && (
          <div className="space-y-6">
            {/* 6.1 Chú thích ngữ pháp */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                ✨ Chú thích ngữ pháp trọng tâm (综合注释)
              </h3>
              {lesson.grammar.map((g, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <h4 className="text-base font-bold text-slate-900">
                    {g.title}
                  </h4>
                  {g.pattern && (
                    <div className="mt-2 inline-block rounded-lg bg-red-50 px-3 py-1 font-mono text-xs font-bold text-red-700">
                      {g.pattern}
                    </div>
                  )}
                  <p className="mt-2 text-sm text-slate-600">{g.explanation}</p>
                  <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
                    {g.examples.map((ex, eIdx) => (
                      <div key={eIdx} className="rounded-lg bg-slate-50 p-2.5">
                        <p className="font-semibold text-slate-900">
                          {ex.hanzi}
                        </p>
                        {showPinyin && (
                          <p className="text-xs text-indigo-600">{ex.pinyin}</p>
                        )}
                        <p className="text-xs text-slate-600">{ex.meaning}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* 6.2 Flashcard ôn tập toàn bộ từ mới Bài học */}
            {currentCard && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="mb-4 text-base font-bold text-slate-900">
                  🃏 Thẻ ghi nhớ từ vựng (Flashcards · {allLessonVocab.length}{' '}
                  từ)
                </h3>
                <div className="mx-auto max-w-xl">
                  <div
                    onClick={() => setCardFlipped(!cardFlipped)}
                    className="flex min-h-[210px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-slate-200 bg-slate-50/60 p-6 text-center transition hover:border-red-300"
                  >
                    <span className="mb-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-xs">
                      Thẻ {vocabIndex + 1} / {allLessonVocab.length} · Bấm vào
                      thẻ để lật
                    </span>
                    <div className="text-5xl font-bold tracking-wide text-slate-900">
                      {currentCard.hanzi}
                    </div>
                    {(cardFlipped || showPinyin) && (
                      <div className="mt-3 text-lg font-semibold text-red-600">
                        {currentCard.pinyin}{' '}
                        {currentCard.pos && (
                          <span className="text-xs font-normal text-slate-400">
                            ({currentCard.pos})
                          </span>
                        )}
                      </div>
                    )}
                    {cardFlipped && (
                      <div className="mt-2 text-base font-medium text-slate-700">
                        {currentCard.meaning}
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCardFlipped(false);
                        setVocabIndex((prev) =>
                          prev === 0 ? allLessonVocab.length - 1 : prev - 1
                        );
                      }}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                    >
                      ← Từ trước
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const next = {
                          ...masteredWords,
                          [currentCard.hanzi]:
                            !masteredWords[currentCard.hanzi],
                        };
                        setMasteredWords(next);
                        localStorage.setItem(
                          'hanyu_v5_mastered',
                          JSON.stringify(next)
                        );
                      }}
                      className={`rounded-xl px-4 py-2 text-xs font-bold ${
                        masteredWords[currentCard.hanzi]
                          ? 'bg-emerald-600 text-white'
                          : 'border border-emerald-300 bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {masteredWords[currentCard.hanzi]
                        ? '✓ Đã thuộc từ này'
                        : 'Đánh dấu đã thuộc'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setCardFlipped(false);
                        setVocabIndex(
                          (prev) => (prev + 1) % allLessonVocab.length
                        );
                      }}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                    >
                      Từ tiếp →
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 6.3 Luyện phản xạ từ mới tự sinh */}
            {vocabDrillQuestions.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">
                    🎯 Luyện thuộc từ mới (Chọn nghĩa đúng)
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setVocabDrillAnswers({});
                      setVocabDrillSeed((s) => s + 1);
                    }}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    ↻ Đổi bộ từ mới
                  </button>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  {vocabDrillQuestions.map((vq, qIdx) => {
                    const chosen = vocabDrillAnswers[qIdx];
                    const answered = chosen !== undefined;
                    return (
                      <div
                        key={qIdx}
                        className="rounded-xl border border-slate-200 p-3.5"
                      >
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-bold text-slate-400">
                            #{qIdx + 1}
                          </span>
                          <span className="text-xl font-bold text-slate-900">
                            {vq.hanzi}
                          </span>
                          {(showPinyin || answered) && (
                            <span className="text-xs font-medium text-indigo-600">
                              ({vq.pinyin})
                            </span>
                          )}
                        </div>
                        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                          {vq.options.map((opt, oIdx) => {
                            let style =
                              'border-slate-200 bg-white text-slate-800 hover:border-slate-400';
                            if (answered) {
                              if (oIdx === vq.answerIndex) {
                                style =
                                  'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                              } else if (oIdx === chosen) {
                                style = 'border-red-400 bg-red-50 text-red-900';
                              }
                            }
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() =>
                                  setVocabDrillAnswers((prev) => ({
                                    ...prev,
                                    [qIdx]: oIdx,
                                  }))
                                }
                                className={`rounded-lg border px-2.5 py-1.5 text-left text-xs transition ${style}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 6.4 Bài tập tổng hợp sách giáo khoa */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">
                  📝 Bài tập tổng hợp &amp; Ngữ pháp (综合练习)
                </h3>
                <button
                  type="button"
                  onClick={() => setQuizAnswers({})}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  ↻ Làm lại
                </button>
              </div>

              <div className="space-y-4">
                {lesson.exercises.map((ex, qIdx) => {
                  const chosen = quizAnswers[qIdx];
                  const answered = chosen !== undefined;
                  return (
                    <div
                      key={qIdx}
                      className="rounded-xl border border-slate-200 p-4"
                    >
                      <p className="text-sm font-bold text-slate-900">
                        Câu {qIdx + 1}: {ex.question}
                      </p>
                      <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                        {ex.options.map((opt, oIdx) => {
                          let style =
                            'border-slate-200 bg-white text-slate-800 hover:border-slate-400';
                          if (answered) {
                            if (oIdx === ex.answerIndex) {
                              style =
                                'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                            } else if (oIdx === chosen) {
                              style = 'border-red-400 bg-red-50 text-red-900';
                            }
                          }
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() =>
                                setQuizAnswers((prev) => ({
                                  ...prev,
                                  [qIdx]: oIdx,
                                }))
                              }
                              className={`rounded-lg border px-3 py-2 text-left text-xs transition ${style}`}
                            >
                              {String.fromCharCode(65 + oIdx)}. {opt}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <p className="mt-2.5 rounded-lg bg-slate-50 p-2 text-xs text-slate-700">
                          <strong>Giải thích:</strong> {ex.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Nút hoàn thành bài học & chuyển sang bài tiếp theo */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <p className="text-xs font-medium text-emerald-900">
                Bạn đã đi trọn lộ trình 6 bước của{' '}
                <strong>Bài {lesson.id}</strong>!
              </p>
              <button
                type="button"
                onClick={handleFinishLessonAndNext}
                className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700"
              >
                ✓ Hoàn thành Bài {lesson.id} &amp; Sang bài tiếp theo →
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

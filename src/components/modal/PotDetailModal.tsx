"use client";

import {
  BOOKS_PER_POT,
  FLOWER_TYPES,
  STAGE_LABELS,
} from "@/lib/constants";
import { getRemainingBooks } from "@/lib/pot-logic";
import { PotSVG } from "@/components/pot/PotSVG";
import { useGardenStore } from "@/store/useGardenStore";

export function PotDetailModal() {
  const selectedPotId = useGardenStore((s) => s.selectedPotId);
  const pots = useGardenStore((s) => s.pots);
  const selectPot = useGardenStore((s) => s.selectPot);

  if (!selectedPotId) return null;

  const pot = pots.find((p) => p.id === selectedPotId);
  if (!pot) return null;

  const flowerLabel =
    FLOWER_TYPES.find((f) => f.id === pot.flowerType)?.label ?? pot.flowerType;
  const remaining = getRemainingBooks(pot);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={() => selectPot(null)}
        aria-hidden
      />

      <div className="relative w-full max-w-sm rounded-2xl bg-amber-50 p-6 shadow-2xl">
        <button
          type="button"
          onClick={() => selectPot(null)}
          className="absolute right-4 top-4 rounded-lg p-1 text-amber-800/60 hover:bg-amber-100"
          aria-label="닫기"
        >
          ✕
        </button>

        <div className="flex flex-col items-center gap-4">
          <PotSVG pot={pot} size={100} />

          <div className="text-center">
            <h2 className="text-lg font-bold text-amber-950">
              {pot.genre} #{pot.potIndex}
            </h2>
            <p className="text-sm text-amber-700">
              {flowerLabel} · {STAGE_LABELS[pot.stage]}
              {pot.isComplete && " · 완성!"}
            </p>
          </div>

          {/* 성장 진행 */}
          <div className="w-full">
            <div className="mb-1 flex justify-between text-xs text-amber-800/60">
              <span>성장 단계</span>
              <span>
                {pot.books.length}/{BOOKS_PER_POT}권
              </span>
            </div>
            <div className="flex gap-1">
              {STAGE_LABELS.map((label, i) => (
                <div
                  key={label}
                  className={`flex-1 rounded-full py-1.5 text-center text-[10px] font-medium ${
                    i <= pot.stage
                      ? "bg-amber-500 text-white"
                      : "bg-amber-100 text-amber-400"
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>
            {!pot.isComplete && (
              <p className="mt-2 text-center text-xs text-amber-700/70">
                다음 단계까지 {remaining}권 남음
              </p>
            )}
          </div>

          {/* 읽은 책 목록 */}
          <div className="w-full">
            <h3 className="mb-2 text-sm font-semibold text-amber-900">
              읽은 책 ({pot.books.length})
            </h3>
            {pot.books.length === 0 ? (
              <p className="text-center text-xs text-amber-600/50 italic">
                아직 기록된 책이 없어요
              </p>
            ) : (
              <ul className="max-h-40 space-y-2 overflow-y-auto">
                {pot.books.map((book, i) => (
                  <li
                    key={`${book.title}-${book.addedAt}`}
                    className="flex items-start gap-2 rounded-lg bg-white/80 px-3 py-2 text-sm"
                  >
                    <span className="mt-0.5 text-xs text-amber-500">
                      {i + 1}.
                    </span>
                    <div>
                      <p className="font-medium text-amber-950">{book.title}</p>
                      <p className="text-[10px] text-amber-600/50">
                        {new Date(book.addedAt).toLocaleDateString("ko-KR")}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { GENRES } from "@/lib/constants";
import { GenreShelf } from "@/components/shelf/GenreShelf";
import { useGardenStore } from "@/store/useGardenStore";

export function WindowSill() {
  const pots = useGardenStore((s) => s.pots);
  const animation = useGardenStore((s) => s.animation);
  const selectPot = useGardenStore((s) => s.selectPot);
  const clearAnimation = useGardenStore((s) => s.clearAnimation);

  useEffect(() => {
    if (!animation.potId) return;
    const timer = setTimeout(clearAnimation, 1200);
    return () => clearTimeout(timer);
  }, [animation.potId, clearAnimation]);

  const totalBooks = pots.reduce((sum, pot) => sum + pot.books.length, 0);
  const completedPots = pots.filter((p) => p.isComplete).length;

  return (
    <div className="relative flex flex-col gap-6">
      {/* 창문 프레임 */}
      <div className="relative overflow-hidden rounded-2xl border-4 border-amber-800/30 bg-gradient-to-b from-sky-200/60 via-sky-100/40 to-amber-50/80 p-6 shadow-inner">
        {/* 하늘 배경 */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-300/30 via-transparent to-transparent" />

        {/* 구름 */}
        <div className="pointer-events-none absolute right-8 top-6 h-8 w-16 rounded-full bg-white/60 blur-sm" />
        <div className="pointer-events-none absolute right-16 top-10 h-6 w-12 rounded-full bg-white/40 blur-sm" />

        {/* 햇빛 */}
        <div className="pointer-events-none absolute left-6 top-4 h-12 w-12 rounded-full bg-yellow-200/50 blur-md" />

        {/* 통계 */}
        <div className="relative mb-4 flex gap-4 text-xs text-amber-900/60">
          <span>📚 읽은 책 {totalBooks}권</span>
          <span>🌸 완성 화분 {completedPots}개</span>
        </div>

        {/* 선반들 */}
        <div className="relative grid gap-6 sm:grid-cols-2">
          {GENRES.map((genre) => (
            <GenreShelf
              key={genre}
              genre={genre}
              pots={pots}
              onPotClick={selectPot}
              animatingPotId={animation.potId}
              animationType={animation.type}
            />
          ))}
        </div>

        {/* 창가 턱 */}
        <div className="mt-4 h-4 rounded-b-lg bg-gradient-to-b from-amber-700/20 to-amber-900/30" />
      </div>
    </div>
  );
}

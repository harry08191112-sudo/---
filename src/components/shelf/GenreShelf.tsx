"use client";

import { GENRE_COLORS } from "@/lib/constants";
import { getPotsByGenre } from "@/lib/pot-logic";
import { PotItem } from "@/components/pot/PotItem";
import type { Pot } from "@/types/garden";

interface GenreShelfProps {
  genre: string;
  pots: Pot[];
  onPotClick: (potId: string) => void;
  animatingPotId?: string | null;
  animationType?: "grow" | "new" | null;
}

export function GenreShelf({
  genre,
  pots,
  onPotClick,
  animatingPotId,
  animationType,
}: GenreShelfProps) {
  const genrePots = getPotsByGenre(pots, genre);
  const shelfColor = GENRE_COLORS[genre] ?? "#8b5a2b";

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <span
          className="inline-block h-3 w-3 rounded-full"
          style={{ backgroundColor: shelfColor }}
        />
        <h3 className="text-sm font-semibold text-amber-950">{genre}</h3>
        <span className="text-xs text-amber-800/50">
          {genrePots.length > 0 ? `${genrePots.length}개` : "비어 있음"}
        </span>
      </div>

      <div className="relative">
        {/* 선반 */}
        <div
          className="absolute bottom-0 left-0 right-0 h-3 rounded-sm shadow-md"
          style={{
            background: `linear-gradient(to bottom, ${shelfColor}cc, ${shelfColor})`,
          }}
        />
        <div
          className="absolute bottom-3 left-0 right-0 h-1 rounded-full opacity-30"
          style={{ backgroundColor: shelfColor }}
        />

        {/* 화분 영역 */}
        <div className="flex min-h-[100px] flex-wrap items-end gap-1 px-2 pb-4">
          {genrePots.length === 0 ? (
            <div className="flex h-[90px] w-full items-center justify-center">
              <p className="text-xs text-amber-800/40 italic">
                첫 책을 기록하면 화분이 생겨요
              </p>
            </div>
          ) : (
            genrePots.map((pot) => (
              <PotItem
                key={pot.id}
                pot={pot}
                onClick={() => onPotClick(pot.id)}
                animating={animatingPotId === pot.id}
                animationType={animationType}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

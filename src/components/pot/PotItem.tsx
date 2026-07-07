"use client";

import { STAGE_LABELS } from "@/lib/constants";
import { PotSVG } from "./PotSVG";
import type { Pot } from "@/types/garden";

interface PotItemProps {
  pot: Pot;
  onClick: () => void;
  animating?: boolean;
  animationType?: "grow" | "new" | null;
}

export function PotItem({ pot, onClick, animating, animationType }: PotItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col items-center gap-1 rounded-xl p-2 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
    >
      <PotSVG
        pot={pot}
        size={72}
        animating={animating}
        animationType={animationType}
      />
      <span className="text-[10px] font-medium text-amber-900/70">
        #{pot.potIndex} · {STAGE_LABELS[pot.stage]}
      </span>
      {pot.isComplete && (
        <span className="rounded-full bg-amber-200/80 px-1.5 py-0.5 text-[9px] text-amber-800">
          완성
        </span>
      )}
    </button>
  );
}

"use client";

import { FLOWER_TYPES, STAGE_LABELS } from "@/lib/constants";
import type { Pot } from "@/types/garden";

interface PotSVGProps {
  pot: Pot;
  size?: number;
  animating?: boolean;
  animationType?: "grow" | "new" | null;
}

function getFlowerColor(flowerType: string): string {
  return FLOWER_TYPES.find((f) => f.id === flowerType)?.color ?? "#e11d48";
}

export function PotSVG({
  pot,
  size = 80,
  animating = false,
  animationType = null,
}: PotSVGProps) {
  const color = getFlowerColor(pot.flowerType);
  const stage = pot.stage;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 100"
      className={`drop-shadow-sm ${animating ? (animationType === "new" ? "animate-pot-appear" : "animate-pot-grow") : ""}`}
      aria-label={`${pot.genre} 화분 - ${STAGE_LABELS[stage]}`}
    >
      {/* 화분 */}
      <path
        d="M18 72 L22 92 L58 92 L62 72 Z"
        fill="#c4a574"
        stroke="#8b6914"
        strokeWidth="1.5"
      />
      <ellipse cx="40" cy="72" rx="24" ry="5" fill="#a08050" />

      {/* 흙 */}
      <ellipse cx="40" cy="70" rx="20" ry="4" fill="#5c4033" />

      {/* 씨앗 (stage 0) */}
      {stage === 0 && (
        <ellipse cx="40" cy="66" rx="4" ry="3" fill="#4a3728" className="animate-pulse" />
      )}

      {/* 새싹 (stage 1) */}
      {stage >= 1 && (
        <g className={animating && stage === 1 ? "animate-sprout" : ""}>
          <path d="M40 68 Q38 58 36 52" stroke="#4ade80" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <ellipse cx="35" cy="51" rx="4" ry="6" fill="#22c55e" transform="rotate(-20 35 51)" />
        </g>
      )}

      {/* 잎 (stage 2) */}
      {stage >= 2 && (
        <g className={animating && stage === 2 ? "animate-sprout" : ""}>
          <path d="M40 65 Q32 55 28 48" stroke="#16a34a" strokeWidth="2" fill="none" />
          <ellipse cx="27" cy="47" rx="6" ry="4" fill="#22c55e" transform="rotate(-30 27 47)" />
          <path d="M40 65 Q48 55 52 48" stroke="#16a34a" strokeWidth="2" fill="none" />
          <ellipse cx="53" cy="47" rx="6" ry="4" fill="#22c55e" transform="rotate(30 53 47)" />
          <line x1="40" y1="68" x2="40" y2="50" stroke="#15803d" strokeWidth="2.5" />
        </g>
      )}

      {/* 봉오리 (stage 3) */}
      {stage >= 3 && (
        <g className={animating && stage === 3 ? "animate-sprout" : ""}>
          <line x1="40" y1="68" x2="40" y2="38" stroke="#15803d" strokeWidth="2.5" />
          <ellipse cx="40" cy="34" rx="7" ry="10" fill={color} opacity="0.7" />
          <path d="M40 28 Q36 22 40 18 Q44 22 40 28" fill={color} opacity="0.9" />
        </g>
      )}

      {/* 꽃 (stage 4) */}
      {stage >= 4 && (
        <g className={animating && stage === 4 ? "animate-bloom" : ""}>
          <line x1="40" y1="68" x2="40" y2="35" stroke="#15803d" strokeWidth="2.5" />
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <ellipse
              key={angle}
              cx="40"
              cy="28"
              rx="8"
              ry="5"
              fill={color}
              transform={`rotate(${angle} 40 28)`}
              opacity="0.9"
            />
          ))}
          <circle cx="40" cy="28" r="5" fill="#fef08a" />
        </g>
      )}
    </svg>
  );
}

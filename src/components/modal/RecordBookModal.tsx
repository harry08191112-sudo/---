"use client";

import { useState } from "react";
import { FLOWER_TYPES, GENRES } from "@/lib/constants";
import { needsFlowerSelection } from "@/lib/pot-logic";
import { useGardenStore } from "@/store/useGardenStore";

type Step = "genre" | "flower" | "title";

export function RecordBookModal() {
  const isOpen = useGardenStore((s) => s.isRecordModalOpen);
  const pots = useGardenStore((s) => s.pots);
  const closeRecordModal = useGardenStore((s) => s.closeRecordModal);
  const recordBook = useGardenStore((s) => s.recordBook);

  const [step, setStep] = useState<Step>("genre");
  const [genre, setGenre] = useState("");
  const [flowerType, setFlowerType] = useState("");
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const reset = () => {
    setStep("genre");
    setGenre("");
    setFlowerType("");
    setTitle("");
    setError("");
  };

  const handleClose = () => {
    reset();
    closeRecordModal();
  };

  const handleGenreSelect = (selected: string) => {
    setGenre(selected);
    setError("");

    if (needsFlowerSelection(pots, selected)) {
      setStep("flower");
    } else {
      setStep("title");
    }
  };

  const handleFlowerSelect = (selected: string) => {
    setFlowerType(selected);
    setStep("title");
    setError("");
  };

  const handleSubmit = () => {
    try {
      recordBook({
        genre,
        title,
        flowerType: needsFlowerSelection(pots, genre) ? flowerType : undefined,
      });
      reset();
    } catch (e) {
      setError(e instanceof Error ? e.message : "기록에 실패했습니다.");
    }
  };

  const handleBack = () => {
    setError("");
    if (step === "title") {
      if (needsFlowerSelection(pots, genre)) {
        setStep("flower");
      } else {
        setStep("genre");
      }
    } else if (step === "flower") {
      setStep("genre");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden
      />

      <div className="relative w-full max-w-md rounded-2xl bg-amber-50 p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-amber-950">책 기록하기</h2>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-1 text-amber-800/60 hover:bg-amber-100"
            aria-label="닫기"
          >
            ✕
          </button>
        </div>

        {/* 단계 표시 */}
        <div className="mb-6 flex gap-2">
          {(["genre", "flower", "title"] as Step[]).map((s, i) => {
            const labels = ["장르", "꽃", "제목"];
            const isActive = step === s;
            const isSkipped = s === "flower" && genre && !needsFlowerSelection(pots, genre);

            return (
              <div
                key={s}
                className={`flex-1 rounded-full py-1 text-center text-xs font-medium ${
                  isSkipped
                    ? "bg-amber-100/50 text-amber-400 line-through"
                    : isActive
                      ? "bg-amber-600 text-white"
                      : "bg-amber-100 text-amber-700"
                }`}
              >
                {i + 1}. {labels[i]}
              </div>
            );
          })}
        </div>

        {/* 장르 선택 */}
        {step === "genre" && (
          <div className="grid grid-cols-2 gap-3">
            {GENRES.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => handleGenreSelect(g)}
                className="rounded-xl border-2 border-amber-200 bg-white px-4 py-3 text-sm font-medium text-amber-900 transition hover:border-amber-400 hover:bg-amber-100"
              >
                {g}
              </button>
            ))}
          </div>
        )}

        {/* 꽃 선택 */}
        {step === "flower" && (
          <div className="grid grid-cols-3 gap-3">
            {FLOWER_TYPES.map((flower) => (
              <button
                key={flower.id}
                type="button"
                onClick={() => handleFlowerSelect(flower.id)}
                className={`flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition hover:scale-105 ${
                  flowerType === flower.id
                    ? "border-amber-500 bg-amber-100"
                    : "border-amber-200 bg-white hover:border-amber-300"
                }`}
              >
                <span
                  className="h-8 w-8 rounded-full shadow-inner"
                  style={{ backgroundColor: flower.color }}
                />
                <span className="text-xs font-medium text-amber-900">
                  {flower.label}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* 제목 입력 */}
        {step === "title" && (
          <div className="flex flex-col gap-4">
            <div className="rounded-lg bg-amber-100/60 px-3 py-2 text-sm text-amber-800">
              <span className="font-medium">{genre}</span>
              {flowerType && (
                <span>
                  {" "}
                  ·{" "}
                  {FLOWER_TYPES.find((f) => f.id === flowerType)?.label}
                </span>
              )}
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && title.trim() && handleSubmit()}
              placeholder="읽은 책 제목을 입력하세요"
              className="w-full rounded-xl border-2 border-amber-200 bg-white px-4 py-3 text-amber-950 placeholder:text-amber-400 focus:border-amber-500 focus:outline-none"
              autoFocus
            />
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!title.trim()}
              className="rounded-xl bg-amber-600 py-3 font-semibold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              기록 완료
            </button>
          </div>
        )}

        {error && (
          <p className="mt-3 text-center text-sm text-red-600">{error}</p>
        )}

        {step !== "genre" && (
          <button
            type="button"
            onClick={handleBack}
            className="mt-4 w-full text-center text-sm text-amber-700/60 hover:text-amber-900"
          >
            ← 이전
          </button>
        )}
      </div>
    </div>
  );
}

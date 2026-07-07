"use client";

import { useEffect } from "react";
import { RecordBookModal } from "@/components/modal/RecordBookModal";
import { PotDetailModal } from "@/components/modal/PotDetailModal";
import { WindowSill } from "@/components/window-sill/WindowSill";
import { useGardenStore } from "@/store/useGardenStore";

export function GardenApp() {
  const hydrated = useGardenStore((s) => s.hydrated);
  const hydrate = useGardenStore((s) => s.hydrate);
  const openRecordModal = useGardenStore((s) => s.openRecordModal);
  const user = useGardenStore((s) => s.user);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-amber-50">
        <p className="text-amber-800/60 animate-pulse">정원을 불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 via-amber-50 to-orange-100">
      {/* 헤더 */}
      <header className="sticky top-0 z-40 border-b border-amber-200/60 bg-amber-50/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-bold text-amber-950">🌿 독서 정원</h1>
            <p className="text-xs text-amber-700/60">
              {user.nickname}님의 창가
            </p>
          </div>
          <button
            type="button"
            onClick={openRecordModal}
            className="rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-amber-700 hover:shadow-lg active:scale-95"
          >
            📖 기록하기
          </button>
        </div>
      </header>

      {/* 메인 */}
      <main className="mx-auto max-w-4xl px-4 py-8">
        <WindowSill />
      </main>

      <RecordBookModal />
      <PotDetailModal />
    </div>
  );
}

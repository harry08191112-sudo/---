import { BOOKS_PER_POT } from "./constants";
import type { AddBookResult, Pot, RecordBookInput } from "@/types/garden";

export function calculateStage(bookCount: number): number {
  return Math.min(Math.max(bookCount, 0), BOOKS_PER_POT - 1);
}

export function derivePotState(pot: Pot): Pot {
  const stage = calculateStage(pot.books.length);
  const isComplete = pot.books.length >= BOOKS_PER_POT;

  return {
    ...pot,
    stage,
    isComplete,
    completedAt: isComplete
      ? pot.completedAt ?? new Date().toISOString()
      : null,
  };
}

export function getActivePotForGenre(pots: Pot[], genre: string): Pot | undefined {
  return pots
    .filter((pot) => pot.genre === genre)
    .sort((a, b) => a.potIndex - b.potIndex)
    .find((pot) => !pot.isComplete);
}

export function needsFlowerSelection(pots: Pot[], genre: string): boolean {
  return !getActivePotForGenre(pots, genre);
}

export function getPotsByGenre(pots: Pot[], genre: string): Pot[] {
  return pots
    .filter((pot) => pot.genre === genre)
    .sort((a, b) => a.potIndex - b.potIndex);
}

export function createPot(
  userId: string,
  genre: string,
  flowerType: string,
  existingGenrePots: Pot[],
  id: string,
): Pot {
  const potIndex =
    existingGenrePots.length > 0
      ? Math.max(...existingGenrePots.map((p) => p.potIndex)) + 1
      : 1;

  const pot: Pot = {
    id,
    userId,
    genre,
    potIndex,
    flowerType,
    stage: 0,
    books: [],
    isComplete: false,
    createdAt: new Date().toISOString(),
    completedAt: null,
  };

  return derivePotState(pot);
}

function addBookToPot(pot: Pot, title: string): Pot {
  const updated: Pot = {
    ...pot,
    books: [
      ...pot.books,
      { title: title.trim(), addedAt: new Date().toISOString() },
    ],
  };

  return derivePotState(updated);
}

export function addBookToGenre(
  pots: Pot[],
  userId: string,
  input: RecordBookInput,
  createId: () => string,
): AddBookResult {
  const { genre, title, flowerType } = input;
  const trimmedTitle = title.trim();

  if (!trimmedTitle) {
    throw new Error("책 제목을 입력해주세요.");
  }

  const genrePots = getPotsByGenre(pots, genre);
  const activePot = getActivePotForGenre(pots, genre);

  if (activePot) {
    const updatedPot = addBookToPot(activePot, trimmedTitle);
    const nextPots = pots.map((pot) =>
      pot.id === activePot.id ? updatedPot : pot,
    );

    return {
      pots: nextPots,
      updatedPotId: updatedPot.id,
      isNewPot: false,
      didComplete: updatedPot.isComplete,
    };
  }

  if (!flowerType) {
    throw new Error("새 화분을 위해 꽃 종류를 선택해주세요.");
  }

  const newPot = createPot(userId, genre, flowerType, genrePots, createId());
  const updatedPot = addBookToPot(newPot, trimmedTitle);

  return {
    pots: [...pots, updatedPot],
    updatedPotId: updatedPot.id,
    isNewPot: true,
    didComplete: updatedPot.isComplete,
  };
}

export function getRemainingBooks(pot: Pot): number {
  return Math.max(BOOKS_PER_POT - pot.books.length, 0);
}

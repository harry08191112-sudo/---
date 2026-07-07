export interface BookEntry {
  title: string;
  addedAt: string;
}

export interface Pot {
  id: string;
  userId: string;
  genre: string;
  potIndex: number;
  flowerType: string;
  stage: number;
  books: BookEntry[];
  isComplete: boolean;
  createdAt: string;
  completedAt: string | null;
}

export interface User {
  id: string;
  nickname: string;
  createdAt: string;
}

export interface GardenState {
  user: User;
  pots: Pot[];
}

export type GrowthStage = 0 | 1 | 2 | 3 | 4;

export interface RecordBookInput {
  genre: string;
  title: string;
  flowerType?: string;
}

export interface AddBookResult {
  pots: Pot[];
  updatedPotId: string;
  isNewPot: boolean;
  didComplete: boolean;
}

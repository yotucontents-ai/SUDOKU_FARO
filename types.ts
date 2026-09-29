export type Board = number[][];

export enum GameMode {
  Classic = 'Classic',
  SudokuX = 'Sudoku X',
}

export enum Difficulty {
  Easy = 'Easy',
  Medium = 'Medium',
  Difficult = 'Difficult',
}

export interface Cell {
  value: number;
  isGiven: boolean;
  notes: number[];
  row: number;
  col: number;
}

export interface GameStats {
    gamesWon: number;
    winStreak: number;
    classicEasyWins: number;
    classicMediumWins: number;
    classicDifficultWins: number;
    sudokuXWins: number;
    noHintsWin: boolean;
    classicEasyTotalTime: number;
    classicMediumTotalTime: number;
    classicDifficultTotalTime: number;
    sudokuXTotalTime: number;
}

export interface ScoreEntry {
    time: number;
    date: number;
}

export interface HighScores {
    [key: string]: ScoreEntry[]; // Key format: `${gameMode}-${difficulty}`
}

export interface Achievement {
    id: string;
    name: string;
    description: string;
    isUnlocked: (stats: GameStats) => boolean;
}

export type PieceKind = 'structure' | 'optics' | 'signal' | 'legacy';

export interface LighthousePiece {
    id: string;
    name: string;
    detail: string;
    kind: PieceKind;
}

export interface Lighthouse {
    id: string;
    name: string;
    location: string;
    year: string;
    description: string;
    quote: string;
    pieces: LighthousePiece[];
}

export interface SagaLevel {
    id: number;
    name: string;
    difficulty: Difficulty;
    gameMode: GameMode;
    lighthouseId: string;
    pieceId: string;
    coinReward: number;
}

export interface LevelResult {
    levelId: number;
    stars: 1 | 2 | 3;
}

export interface PlayerProgress {
    currentLevelId: number;
    levelResults: Record<number, LevelResult>;
    coins: number;
    streakDays: number;
    lastPlayedDate: string | null;
    unlockedPieceIds: string[];
}
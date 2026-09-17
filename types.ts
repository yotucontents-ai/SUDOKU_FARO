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
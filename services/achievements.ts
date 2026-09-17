
import { Achievement, GameStats } from '../types';

export const ACHIEVEMENTS: Achievement[] = [
    {
        id: 'first_win',
        name: 'First Victory',
        description: 'Complete your first Sudoku puzzle.',
        isUnlocked: (stats: GameStats) => stats.gamesWon >= 1,
    },
    {
        id: 'easy_master',
        name: 'Easy Mode Novice',
        description: 'Win 5 games on Classic Easy.',
        isUnlocked: (stats: GameStats) => stats.classicEasyWins >= 5,
    },
    {
        id: 'medium_master',
        name: 'Medium Mode Adept',
        description: 'Win 5 games on Classic Medium.',
        isUnlocked: (stats: GameStats) => stats.classicMediumWins >= 5,
    },
    {
        id: 'hard_master',
        name: 'Hard Mode Master',
        description: 'Complete a Classic puzzle on Difficult.',
        isUnlocked: (stats: GameStats) => stats.classicDifficultWins >= 1,
    },
    {
        id: 'win_streak_5',
        name: 'On a Roll',
        description: 'Achieve a 5-win streak.',
        isUnlocked: (stats: GameStats) => stats.winStreak >= 5,
    },
    {
        id: 'no_hints',
        name: 'Pure Skill',
        description: 'Win a game without using any hints.',
        isUnlocked: (stats: GameStats) => stats.noHintsWin,
    },
    {
        id: 'sudoku_x_win',
        name: 'X Marks the Spot',
        description: 'Win a game of Sudoku X.',
        isUnlocked: (stats: GameStats) => stats.sudokuXWins >= 1,
    },
];
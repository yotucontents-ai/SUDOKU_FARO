
import { Achievement, GameStats } from '../types';

export const ACHIEVEMENTS: Achievement[] = [
    {
        id: 'first_win',
        name: 'Primera Luz',
        description: 'Completá tu primer sudoku.',
        isUnlocked: (stats: GameStats) => stats.gamesWon >= 1,
    },
    {
        id: 'easy_master',
        name: 'Marinero de Agua Dulce',
        description: 'Ganá 5 partidas en Classic - Aguas Calmas.',
        isUnlocked: (stats: GameStats) => stats.classicEasyWins >= 5,
    },
    {
        id: 'medium_master',
        name: 'Timonel Experto',
        description: 'Ganá 5 partidas en Classic - Brisa Media.',
        isUnlocked: (stats: GameStats) => stats.classicMediumWins >= 5,
    },
    {
        id: 'hard_master',
        name: 'Capitán de Tormenta',
        description: 'Completá un puzzle Classic en Alerta de Galerna.',
        isUnlocked: (stats: GameStats) => stats.classicDifficultWins >= 1,
    },
    {
        id: 'win_streak_5',
        name: 'Viento a Favor',
        description: 'Conseguí una racha de 5 victorias.',
        isUnlocked: (stats: GameStats) => stats.winStreak >= 5,
    },
    {
        id: 'no_hints',
        name: 'Ojo de Águila',
        description: 'Ganá una partida sin usar ninguna pista.',
        isUnlocked: (stats: GameStats) => stats.noHintsWin,
    },
    {
        id: 'sudoku_x_win',
        name: 'La X Marca el Rumbo',
        description: 'Ganá una partida de Sudoku X.',
        isUnlocked: (stats: GameStats) => stats.sudokuXWins >= 1,
    },
];
import { GameStats, HighScores, Achievement } from '../types';
import { ACHIEVEMENTS } from './achievements';

const STATS_KEY = 'sudoku_stats_v2';
const HIGH_SCORES_KEY = 'sudoku_high_scores_v2';
const UNLOCKED_ACHIEVEMENTS_KEY = 'sudoku_unlocked_achievements_v2';

export const defaultStats: GameStats = {
    gamesWon: 0,
    winStreak: 0,
    classicEasyWins: 0,
    classicMediumWins: 0,
    classicDifficultWins: 0,
    sudokuXWins: 0,
    noHintsWin: false,
    classicEasyTotalTime: 0,
    classicMediumTotalTime: 0,
    classicDifficultTotalTime: 0,
    sudokuXTotalTime: 0,
};

export const loadStats = (): GameStats => {
    try {
        const saved = localStorage.getItem(STATS_KEY);
        return saved ? { ...defaultStats, ...JSON.parse(saved) } : defaultStats;
    } catch (e) {
        return defaultStats;
    }
};

export const saveStats = (stats: GameStats) => {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
};

export const loadHighScores = (): HighScores => {
    try {
        const saved = localStorage.getItem(HIGH_SCORES_KEY);
        return saved ? JSON.parse(saved) : {};
    } catch (e) {
        return {};
    }
};

export const saveHighScores = (scores: HighScores) => {
    localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(scores));
};

export const loadUnlockedAchievementIds = (): string[] => {
    try {
        const saved = localStorage.getItem(UNLOCKED_ACHIEVEMENTS_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch (e) {
        return [];
    }
};

export const saveUnlockedAchievementIds = (ids: string[]) => {
    localStorage.setItem(UNLOCKED_ACHIEVEMENTS_KEY, JSON.stringify(ids));
};

export const checkAndUnlockAchievements = (stats: GameStats): { newAchievements: Achievement[], allUnlockedIds: string[] } => {
    const currentlyUnlocked = loadUnlockedAchievementIds();
    const newAchievements: Achievement[] = [];
    
    ACHIEVEMENTS.forEach(achievement => {
        if (!currentlyUnlocked.includes(achievement.id) && achievement.isUnlocked(stats)) {
            newAchievements.push(achievement);
            currentlyUnlocked.push(achievement.id);
        }
    });

    if (newAchievements.length > 0) {
        saveUnlockedAchievementIds(currentlyUnlocked);
    }

    return { newAchievements, allUnlockedIds: currentlyUnlocked };
};
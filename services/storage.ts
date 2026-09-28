import { GameStats, HighScores, Achievement, PlayerProgress } from '../types';
import { ACHIEVEMENTS } from './achievements';
import { SAGA_LEVELS } from './saga';

const STATS_KEY = 'sudoku_stats_v2';
const HIGH_SCORES_KEY = 'sudoku_high_scores_v2';
const UNLOCKED_ACHIEVEMENTS_KEY = 'sudoku_unlocked_achievements_v2';
const PROGRESS_KEY = 'sudoku_saga_progress_v1';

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

export const defaultProgress: PlayerProgress = {
    currentLevelId: 1,
    levelResults: {},
    coins: 0,
    streakDays: 0,
    lastPlayedDate: null,
    unlockedPieceIds: [],
};

export const loadProgress = (): PlayerProgress => {
    try {
        const saved = localStorage.getItem(PROGRESS_KEY);
        return saved ? { ...defaultProgress, ...JSON.parse(saved) } : { ...defaultProgress };
    } catch (e) {
        return { ...defaultProgress };
    }
};

export const saveProgress = (progress: PlayerProgress) => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
};

const todayKey = (): string => {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

const daysBetween = (a: string, b: string): number => {
    const [ay, am, ad] = a.split('-').map(Number);
    const [by, bm, bd] = b.split('-').map(Number);
    const msPerDay = 24 * 60 * 60 * 1000;
    return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / msPerDay);
};

const nextStreak = (progress: PlayerProgress): number => {
    const today = todayKey();
    if (!progress.lastPlayedDate) return 1;
    const diff = daysBetween(progress.lastPlayedDate, today);
    if (diff === 0) return progress.streakDays || 1;
    if (diff === 1) return (progress.streakDays || 0) + 1;
    return 1;
};

export const recordLevelWin = (
    progress: PlayerProgress,
    levelId: number,
    stars: 1 | 2 | 3,
    coinReward: number,
    pieceId: string,
): PlayerProgress => {
    const existing = progress.levelResults[levelId];
    const bestStars = existing ? (Math.max(existing.stars, stars) as 1 | 2 | 3) : stars;

    const isFrontierClear = levelId === progress.currentLevelId;
    const nextLevelId = isFrontierClear
        ? Math.min(levelId + 1, SAGA_LEVELS.length + 1)
        : progress.currentLevelId;

    return {
        ...progress,
        currentLevelId: nextLevelId,
        levelResults: { ...progress.levelResults, [levelId]: { levelId, stars: bestStars } },
        coins: progress.coins + coinReward,
        unlockedPieceIds: progress.unlockedPieceIds.includes(pieceId)
            ? progress.unlockedPieceIds
            : [...progress.unlockedPieceIds, pieceId],
        streakDays: nextStreak(progress),
        lastPlayedDate: todayKey(),
    };
};
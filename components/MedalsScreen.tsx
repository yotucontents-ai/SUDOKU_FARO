import React, { useState } from 'react';
import { GameStats, HighScores, GameMode, Difficulty } from '../types';
import { ACHIEVEMENTS } from '../services/achievements';

interface MedalsScreenProps {
    stats: GameStats;
    highScores: HighScores;
    unlockedAchievementIds: string[];
}

const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds === Infinity) return 'N/A';
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = Math.round(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
};

const MedalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="12" cy="14" r="6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9L7 3M15 9l2-6" />
    </svg>
);

const Leaderboard: React.FC<{ stats: GameStats, highScores: HighScores }> = ({ stats, highScores }) => {
    const modes = Object.values(GameMode);
    const difficulties = Object.values(Difficulty);

    const getCategoryStats = (mode: GameMode, diff: Difficulty) => {
        if (mode === GameMode.Classic) {
            if (diff === Difficulty.Easy) return { wins: stats.classicEasyWins, totalTime: stats.classicEasyTotalTime };
            if (diff === Difficulty.Medium) return { wins: stats.classicMediumWins, totalTime: stats.classicMediumTotalTime };
            if (diff === Difficulty.Difficult) return { wins: stats.classicDifficultWins, totalTime: stats.classicDifficultTotalTime };
        }
        if (mode === GameMode.SudokuX) {
            return { wins: stats.sudokuXWins, totalTime: stats.sudokuXTotalTime };
        }
        return { wins: 0, totalTime: 0 };
    };

    return (
        <div className="space-y-4">
            {modes.map(mode => (
                <div key={mode}>
                    <h4 className="font-display font-bold text-primary dark:text-sand mb-2">{mode}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {difficulties.map(diff => {
                            const key = `${mode}-${diff}`;
                            const scores = highScores[key] || [];
                            const categoryStats = getCategoryStats(mode, diff);
                            const avgTime = categoryStats.wins > 0 ? categoryStats.totalTime / categoryStats.wins : 0;

                            return (
                                <div key={diff} className="bg-white dark:bg-night-deep p-3 rounded-lg shadow-sm">
                                    <h5 className="font-semibold text-primary dark:text-sand">{diff}</h5>
                                    <div className="text-sm space-y-1 mt-2 text-ink-soft dark:text-sand/70">
                                        <p><span className="font-semibold text-ink dark:text-sand">Ganadas:</span> {categoryStats.wins}</p>
                                        <p><span className="font-semibold text-ink dark:text-sand">Tiempo Medio:</span> {formatTime(avgTime)}</p>
                                        <h6 className="font-semibold text-ink dark:text-sand pt-2">Mejores Tiempos:</h6>
                                        {scores.length > 0 ? (
                                            <ol className="list-decimal list-inside text-sm space-y-1">
                                                {scores.map((score, i) => <li key={i}>{formatTime(score.time)}</li>)}
                                            </ol>
                                        ) : (
                                            <p className="text-sm text-ink-soft/60 dark:text-sand/40">Sin registros aún.</p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
};

const MedalsScreen: React.FC<MedalsScreenProps> = ({ stats, highScores, unlockedAchievementIds }) => {
    const [activeTab, setActiveTab] = useState<'medals' | 'leaderboard'>('medals');

    const tabButtonClass = (tab: 'medals' | 'leaderboard') =>
        `px-4 py-2 font-bold text-sm transition-colors rounded-t-lg ${
            activeTab === tab ? 'bg-white dark:bg-night-deep text-primary dark:text-beacon' : 'text-ink-soft dark:text-sand/50 hover:text-primary dark:hover:text-sand'
        }`;

    return (
        <div className="flex flex-col w-full px-4 pt-4 pb-6 gap-4">
            <div>
                <h1 className="font-display text-2xl font-bold text-primary dark:text-sand">Medallas de Farero</h1>
                <p className="text-sm text-ink-soft dark:text-sand/70 mt-1">Hitos de destreza deductiva. {unlockedAchievementIds.length} de {ACHIEVEMENTS.length} desbloqueadas.</p>
            </div>

            <div className="flex border-b border-sand-dark dark:border-white/10">
                <button onClick={() => setActiveTab('medals')} className={tabButtonClass('medals')}>Medallas</button>
                <button onClick={() => setActiveTab('leaderboard')} className={tabButtonClass('leaderboard')}>Mejores Tiempos</button>
            </div>

            {activeTab === 'medals' && (
                <div className="grid grid-cols-2 gap-3">
                    {ACHIEVEMENTS.map(ach => {
                        const unlocked = unlockedAchievementIds.includes(ach.id);
                        return (
                            <div key={ach.id} className={`p-3 rounded-xl flex flex-col items-center text-center gap-1 shadow-sm ${unlocked ? 'bg-white dark:bg-night-deep' : 'bg-sand dark:bg-night-deep/50 opacity-60'}`}>
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center my-1 ${unlocked ? 'bg-beacon/20 text-beacon-dark dark:text-beacon' : 'bg-sand-dark dark:bg-primary-dark text-ink-soft/50 dark:text-sand/30'}`}>
                                    <MedalIcon />
                                </div>
                                <span className="font-bold text-sm text-primary dark:text-sand leading-tight">{ach.name}</span>
                                <span className="text-xs text-ink-soft dark:text-sand/60 leading-tight">{ach.description}</span>
                            </div>
                        );
                    })}
                </div>
            )}

            {activeTab === 'leaderboard' && <Leaderboard stats={stats} highScores={highScores} />}
        </div>
    );
};

export default MedalsScreen;

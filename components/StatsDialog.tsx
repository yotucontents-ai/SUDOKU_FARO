import React, { useState } from 'react';
import { GameStats, HighScores, GameMode, Difficulty, ScoreEntry } from '../types';
import { ACHIEVEMENTS } from '../services/achievements';

interface StatsDialogProps {
    onClose: () => void;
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
            // Assuming SudokuX doesn't have difficulty-specific time stats in this structure, we can show general SudokuX wins.
            // Or if they are tracked separately, add them to GameStats type.
            return { wins: stats.sudokuXWins, totalTime: stats.sudokuXTotalTime };
        }
        return { wins: 0, totalTime: 0 };
    };
    
    return (
        <div className="space-y-4">
            {modes.map(mode => (
                <div key={mode}>
                    <h4 className="font-bold text-lg text-indigo-600 dark:text-cyan-400 mb-2">{mode}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {difficulties.map(diff => {
                            const key = `${mode}-${diff}`;
                            const scores = highScores[key] || [];
                            const categoryStats = getCategoryStats(mode, diff);
                            const avgTime = categoryStats.wins > 0 ? categoryStats.totalTime / categoryStats.wins : 0;

                            return (
                                <div key={diff} className="bg-slate-200 dark:bg-slate-900 p-3 rounded-lg">
                                    <h5 className="font-semibold text-slate-700 dark:text-slate-300">{diff}</h5>
                                    <div className="text-sm space-y-1 mt-2">
                                        <p><span className="font-semibold">Games Won:</span> {categoryStats.wins}</p>
                                        <p><span className="font-semibold">Avg Time:</span> {formatTime(avgTime)}</p>
                                        <h6 className="font-semibold pt-2">Best Times:</h6>
                                        {scores.length > 0 ? (
                                            <ol className="list-decimal list-inside text-sm space-y-1">
                                                {scores.map((score, i) => (
                                                    <li key={i}>{formatTime(score.time)}</li>
                                                ))}
                                            </ol>
                                        ) : (
                                            <p className="text-sm text-slate-500 dark:text-slate-500">No scores yet.</p>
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

const Achievements: React.FC<{ unlockedIds: string[] }> = ({ unlockedIds }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ACHIEVEMENTS.map(ach => {
                const isUnlocked = unlockedIds.includes(ach.id);
                return (
                    <div key={ach.id} className={`p-3 rounded-lg transition-all ${isUnlocked ? 'bg-slate-200 dark:bg-slate-700' : 'bg-slate-100 dark:bg-slate-800 opacity-60'}`}>
                        <h5 className={`font-bold ${isUnlocked ? 'text-yellow-500 dark:text-yellow-400' : 'text-slate-600 dark:text-slate-400'}`}>{ach.name}</h5>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{ach.description}</p>
                    </div>
                )
            })}
        </div>
    );
};


const StatsDialog: React.FC<StatsDialogProps> = ({ onClose, stats, highScores, unlockedAchievementIds }) => {
    const [activeTab, setActiveTab] = useState<'achievements' | 'leaderboard'>('achievements');

    const tabButtonClass = (tabName: 'achievements' | 'leaderboard') =>
        `px-4 py-2 font-semibold transition-colors rounded-t-lg ${
            activeTab === tabName ? 'bg-slate-200 dark:bg-slate-700 text-indigo-600 dark:text-cyan-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-300/50 dark:hover:bg-slate-700/50'
        }`;

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] transform transition-all animate-fade-in-up" onClick={e => e.stopPropagation()}>
                <div className="p-6 border-b border-slate-300 dark:border-slate-700 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-indigo-600 dark:text-cyan-400">Player Stats</h2>
                    <button onClick={onClose} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white text-2xl font-bold">&times;</button>
                </div>
                
                <div className="px-6 pt-4 border-b border-slate-300 dark:border-slate-600">
                    <button onClick={() => setActiveTab('achievements')} className={tabButtonClass('achievements')}>Achievements</button>
                    <button onClick={() => setActiveTab('leaderboard')} className={tabButtonClass('leaderboard')}>Leaderboards</button>
                </div>

                <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
                    {activeTab === 'achievements' && <Achievements unlockedIds={unlockedAchievementIds} />}
                    {activeTab === 'leaderboard' && <Leaderboard stats={stats} highScores={highScores} />}
                </div>
            </div>
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default StatsDialog;
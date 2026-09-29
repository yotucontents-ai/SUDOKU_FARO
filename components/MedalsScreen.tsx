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

const LightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.45.9 1.15.9 1.9V16h5.2v-.2c0-.75.3-1.45.9-1.9A6 6 0 0012 3z" />
    </svg>
);

const SailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 20h12M12 4v14M12 4l5 8H12V4zM12 10l-5 6h5v-6z" />
    </svg>
);

const WheelIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="2" />
        <path strokeLinecap="round" d="M12 5v2M12 17v2M5 12h2M17 12h2M7.2 7.2l1.4 1.4M15.4 15.4l1.4 1.4M7.2 16.8l1.4-1.4M15.4 8.6l1.4-1.4" />
    </svg>
);

const StormIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01.9-7.9A5 5 0 0117.5 10 3.5 3.5 0 0117 17H7z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 13l-2 4h2.5l-1.5 4" />
    </svg>
);

const FlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 21V4m0 1h11l-2.5 3.5L16 12H5" />
    </svg>
);

const EyeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7S2.5 12 2.5 12z" />
        <circle cx="12" cy="12" r="2.5" />
    </svg>
);

const XCompassIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <circle cx="12" cy="12" r="8" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 9.5l5 5m0-5l-5 5" />
    </svg>
);

const ACHIEVEMENT_STYLE: Record<string, { icon: React.FC; tint: number }> = {
    first_win: { icon: LightIcon, tint: 0 },
    easy_master: { icon: SailIcon, tint: 1 },
    medium_master: { icon: WheelIcon, tint: 2 },
    hard_master: { icon: StormIcon, tint: 1 },
    win_streak_5: { icon: FlagIcon, tint: 0 },
    no_hints: { icon: EyeIcon, tint: 0 },
    sudoku_x_win: { icon: XCompassIcon, tint: 2 },
};

const TINT_CLASSES = [
    'bg-beacon/20 text-beacon-dark dark:text-beacon',
    'bg-primary/10 text-primary dark:bg-sand/10 dark:text-sand',
    'bg-seafoam/15 text-seafoam-dark dark:text-seafoam',
];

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
            <div className="flex items-start justify-between gap-2">
                <div>
                    <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-beacon-dark dark:text-beacon">
                        ⚓ Taller del Guardafaros
                    </span>
                    <h1 className="font-display text-2xl font-bold text-primary dark:text-sand mt-0.5">Medallas de Farero</h1>
                    <p className="text-sm text-ink-soft dark:text-sand/70 mt-1">Hitos de destreza deductiva.</p>
                </div>
                <span className="shrink-0 font-bold text-sm text-beacon-dark dark:text-beacon bg-beacon/15 px-2.5 py-1 rounded-full">
                    {unlockedAchievementIds.length} Desbloqueadas
                </span>
            </div>

            <div className="flex border-b border-sand-dark dark:border-white/10">
                <button onClick={() => setActiveTab('medals')} className={tabButtonClass('medals')}>Medallas</button>
                <button onClick={() => setActiveTab('leaderboard')} className={tabButtonClass('leaderboard')}>Mejores Tiempos</button>
            </div>

            {activeTab === 'medals' && (
                <>
                    <div className="grid grid-cols-3 gap-2.5">
                        {ACHIEVEMENTS.map(ach => {
                            const unlocked = unlockedAchievementIds.includes(ach.id);
                            const style = ACHIEVEMENT_STYLE[ach.id] ?? { icon: LightIcon, tint: 0 };
                            const Icon = style.icon;
                            return (
                                <div key={ach.id} className={`p-2.5 rounded-xl flex flex-col items-center text-center gap-1 shadow-sm ${unlocked ? 'bg-white dark:bg-night-deep' : 'bg-sand dark:bg-night-deep/50 opacity-60'}`}>
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center my-1 shadow-inner ${unlocked ? TINT_CLASSES[style.tint] : 'bg-sand-dark dark:bg-primary-dark text-ink-soft/40 dark:text-sand/25'}`}>
                                        <Icon />
                                    </div>
                                    <span className="font-bold text-[13px] text-primary dark:text-sand leading-tight">{ach.name}</span>
                                    <span className="text-[11px] text-ink-soft dark:text-sand/60 leading-tight">{ach.description}</span>
                                    <span className={`mt-1 inline-block text-[10px] font-extrabold px-1.5 py-0.5 rounded ${unlocked ? 'text-beacon-dark dark:text-beacon bg-beacon/15' : 'text-ink-soft/50 dark:text-sand/30 bg-sand-dark dark:bg-primary-dark'}`}>
                                        {unlocked ? 'Logrado' : 'Bloqueada'}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="p-4 rounded-xl bg-sand dark:bg-night-deep/60 flex items-start gap-2.5">
                        <span className="text-beacon-dark dark:text-beacon text-lg leading-none shrink-0">"</span>
                        <p className="text-sm text-ink-soft dark:text-sand/70 italic leading-snug">
                            Una luz en la orilla no solo advierte del peligro de las rocas; también recuerda al navegante que un hogar le espera más allá del oleaje.
                        </p>
                    </div>
                </>
            )}

            {activeTab === 'leaderboard' && <Leaderboard stats={stats} highScores={highScores} />}
        </div>
    );
};

export default MedalsScreen;

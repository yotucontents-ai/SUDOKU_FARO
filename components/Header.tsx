import React from 'react';
import { Difficulty, GameMode } from '../types';

interface HeaderProps {
    difficulty: Difficulty;
    gameMode: GameMode;
    timer: number;
    lives: number;
    onNewGame: () => void;
    onReset: () => void;
    onOpenStats: () => void;
    onToggleTheme: () => void;
}

const TrophyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 22h16" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
);

// FIX: Explicitly type HeartIcon as React.FC to allow React's special `key` prop without a TypeScript error.
const HeartIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${filled ? 'text-red-500' : 'text-slate-500 dark:text-slate-600'}`} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
    </svg>
);

const LightbulbIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
};

const Header: React.FC<HeaderProps> = ({ difficulty, gameMode, timer, lives, onNewGame, onReset, onOpenStats, onToggleTheme }) => {
    return (
        <div className="w-full flex justify-between items-center mb-2 flex-wrap gap-2">
            <div>
                <h1 className="text-3xl font-bold text-indigo-600 dark:text-cyan-400">Sudoku</h1>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{gameMode} - {difficulty}</span>
            </div>
            <div className="flex items-center gap-4">
                 <div className="flex gap-1">{[...Array(2)].map((_, i) => <HeartIcon key={i} filled={i < lives} />)}</div>
                 <div className="font-mono text-xl">{formatTime(timer)}</div>
                <button onClick={onOpenStats} title="Achievements & Stats" className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                   <TrophyIcon />
                </button>
                <button onClick={onToggleTheme} title="Toggle Theme" className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                   <LightbulbIcon />
                </button>
            </div>
            <div className="w-full flex justify-end gap-2">
                 <button onClick={onReset} className="bg-slate-600 text-white px-3 py-1.5 rounded-md text-sm font-semibold hover:bg-slate-500 transition-colors">
                    Reset
                </button>
                 <button onClick={onNewGame} className="bg-indigo-600 text-white px-3 py-1.5 rounded-md text-sm font-semibold hover:bg-indigo-500 transition-colors">
                    New Game
                </button>
            </div>
        </div>
    );
};

export default Header;
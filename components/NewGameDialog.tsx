import React, { useState } from 'react';
import { Difficulty, GameMode } from '../types';

interface NewGameDialogProps {
    onStart: (difficulty: Difficulty, mode: GameMode) => void;
    onOpenStats: () => void;
}

const TrophyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-7 w-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 22h16" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
);

const NewGameDialog: React.FC<NewGameDialogProps> = ({ onStart, onOpenStats }) => {
    const [selectedMode, setSelectedMode] = useState<GameMode>(GameMode.Classic);

    const modeButtonClass = (mode: GameMode) => 
        `px-4 py-2 rounded-t-lg font-semibold transition-colors text-sm sm:text-base ${
            selectedMode === mode ? 'bg-slate-200 dark:bg-slate-700 text-indigo-600 dark:text-cyan-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-300/50 dark:hover:bg-slate-700/50'
        }`;

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="relative bg-slate-100 dark:bg-slate-800 p-6 sm:p-8 rounded-2xl shadow-2xl text-center w-full max-w-md mx-4 transform transition-all animate-fade-in-up">
                <button
                    onClick={onOpenStats}
                    className="absolute top-4 right-4 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                    title="Player Stats"
                >
                    <TrophyIcon />
                </button>
                <h2 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-cyan-400">New Game</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-6">Select a game mode and difficulty.</p>
                
                <div className="flex justify-center border-b border-slate-300 dark:border-slate-600 mb-6">
                    <button onClick={() => setSelectedMode(GameMode.Classic)} className={modeButtonClass(GameMode.Classic)}>Classic</button>
                    <button onClick={() => setSelectedMode(GameMode.SudokuX)} className={modeButtonClass(GameMode.SudokuX)}>Sudoku X</button>
                </div>

                <div className="flex flex-col gap-4">
                    <button 
                        onClick={() => onStart(Difficulty.Easy, selectedMode)}
                        className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-500 transition-transform transform hover:scale-105"
                    >
                        Easy
                    </button>
                    <button 
                        onClick={() => onStart(Difficulty.Medium, selectedMode)}
                        className="w-full bg-yellow-600 text-white font-bold py-3 rounded-lg hover:bg-yellow-500 transition-transform transform hover:scale-105"
                    >
                        Medium
                    </button>
                    <button 
                        onClick={() => onStart(Difficulty.Difficult, selectedMode)}
                        className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-500 transition-transform transform hover:scale-105"
                    >
                        Difficult
                    </button>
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

export default NewGameDialog;
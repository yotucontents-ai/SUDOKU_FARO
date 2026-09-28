import React, { useState } from 'react';
import { Difficulty, GameMode } from '../types';

interface NewGameDialogProps {
    onStart: (difficulty: Difficulty, mode: GameMode) => void;
}

const NewGameDialog: React.FC<NewGameDialogProps> = ({ onStart }) => {
    const [selectedMode, setSelectedMode] = useState<GameMode>(GameMode.Classic);

    const modeButtonClass = (mode: GameMode) =>
        `px-4 py-2 rounded-t-lg font-bold transition-colors text-sm sm:text-base ${
            selectedMode === mode ? 'bg-white dark:bg-night-deep text-primary dark:text-beacon' : 'bg-transparent text-ink-soft dark:text-sand/50 hover:text-primary dark:hover:text-sand'
        }`;

    return (
        <div className="flex items-center justify-center px-4 pt-10">
            <div className="relative bg-white dark:bg-night-deep p-6 sm:p-8 rounded-2xl shadow-[0_12px_32px_rgba(27,59,95,0.12)] text-center w-full max-w-md">
                <h2 className="font-display text-2xl sm:text-3xl font-bold mb-2 text-primary dark:text-sand">Práctica Libre</h2>
                <p className="text-ink-soft dark:text-sand/60 mb-6 text-sm">Elegí modo y dificultad para jugar sin afectar tu Camino del Farero.</p>

                <div className="flex justify-center border-b border-sand-dark dark:border-white/10 mb-6">
                    <button onClick={() => setSelectedMode(GameMode.Classic)} className={modeButtonClass(GameMode.Classic)}>Classic</button>
                    <button onClick={() => setSelectedMode(GameMode.SudokuX)} className={modeButtonClass(GameMode.SudokuX)}>Sudoku X</button>
                </div>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={() => onStart(Difficulty.Easy, selectedMode)}
                        className="w-full bg-gradient-to-b from-seafoam to-seafoam-dark text-white font-display font-bold py-3 rounded-xl shadow-[0_5px_0_#1f4640] active:translate-y-1 active:shadow-none transition-all"
                    >
                        Aguas Calmas
                    </button>
                    <button
                        onClick={() => onStart(Difficulty.Medium, selectedMode)}
                        className="w-full bg-gradient-to-b from-beacon to-beacon-dark text-primary font-display font-bold py-3 rounded-xl shadow-[0_5px_0_#8a5c14] active:translate-y-1 active:shadow-none transition-all"
                    >
                        Brisa Media
                    </button>
                    <button
                        onClick={() => onStart(Difficulty.Difficult, selectedMode)}
                        className="w-full bg-gradient-to-b from-coral to-[#a13a27] text-white font-display font-bold py-3 rounded-xl shadow-[0_5px_0_#7a2a1b] active:translate-y-1 active:shadow-none transition-all"
                    >
                        Alerta de Galerna
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NewGameDialog;

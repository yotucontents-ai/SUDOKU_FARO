import React from 'react';
import { Cell as CellType, GameMode } from '../types';

interface CellProps {
    cell: CellType;
    isSelected: boolean;
    isRelated: boolean;
    isSameNumber: boolean;
    isIncorrect: boolean;
    onClick: () => void;
    isHintActive: boolean;
    gameMode: GameMode;
}

const CellComponent: React.FC<CellProps> = ({ cell, isSelected, isRelated, isSameNumber, isIncorrect, onClick, isHintActive, gameMode }) => {
    const { value, isGiven, notes, row, col } = cell;

    const baseClasses = "relative text-2xl sm:text-3xl font-semibold aspect-square focus:outline-none transition-colors duration-150";
    
    let backgroundClass = "bg-white dark:bg-slate-800";
    if (isSelected) {
        backgroundClass = "bg-indigo-300 dark:bg-indigo-500/60";
    } else if (isSameNumber) {
        backgroundClass = "bg-indigo-200/80 dark:bg-indigo-400/50";
    } else if (isRelated) {
        backgroundClass = "bg-slate-200 dark:bg-slate-700/50";
    } else if (gameMode === GameMode.SudokuX && (row === col || row + col === 8)) {
        backgroundClass = "bg-slate-200/80 dark:bg-slate-700/40";
    }

    const borderClasses = `
        ${(col === 3 || col === 6) ? 'border-l-4 border-slate-400 dark:border-slate-500' : (col !== 0 ? 'border-l border-slate-400 dark:border-slate-500' : '')} 
        ${(row === 3 || row === 6) ? 'border-t-4 border-slate-400 dark:border-slate-500' : (row !== 0 ? 'border-t border-slate-400 dark:border-slate-500' : '')}
    `;

    let textClass = isGiven ? "text-slate-900 dark:text-slate-300" : "text-blue-600 dark:text-cyan-400";
    if (isSelected) {
        textClass = "text-black dark:text-white";
    }
    
    if (isIncorrect) {
        textClass = "text-red-500";
    }

    const hintHoverClass = isHintActive && value === 0 && !isGiven ? "hover:bg-yellow-500/50" : "";

    return (
        <div 
            className={`${baseClasses} ${backgroundClass} ${borderClasses} cursor-pointer ${hintHoverClass}`}
            onClick={onClick}
            tabIndex={0}
        >
            {value !== 0 ? (
                <span className={`${textClass} w-full h-full flex items-center justify-center`}>{value}</span>
            ) : (
                <div className="grid grid-cols-3 grid-rows-3 w-full h-full text-xs text-slate-600 dark:text-slate-400">
                    {Array.from({ length: 9 }, (_, i) => i + 1).map(noteNum => (
                        <div key={noteNum} className="flex items-center justify-center">
                            {notes.includes(noteNum) ? noteNum : '\u00A0'}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CellComponent;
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

    const baseClasses = "relative text-2xl sm:text-3xl font-display font-bold aspect-square focus:outline-none transition-colors duration-150";

    let backgroundClass = "bg-white dark:bg-night-deep";
    if (isSelected) {
        backgroundClass = "bg-tide dark:bg-seafoam-dark/50";
    } else if (isSameNumber) {
        backgroundClass = "bg-tide/60 dark:bg-seafoam-dark/30";
    } else if (isRelated) {
        backgroundClass = "bg-amber-tint dark:bg-primary-dark/60";
    } else if (gameMode === GameMode.SudokuX && (row === col || row + col === 8)) {
        backgroundClass = "bg-amber-tint/70 dark:bg-primary-dark/40";
    }

    const borderClasses = `
        ${(col === 3 || col === 6) ? 'border-l-4 border-primary dark:border-sand/40' : (col !== 0 ? 'border-l border-primary/25 dark:border-sand/15' : '')}
        ${(row === 3 || row === 6) ? 'border-t-4 border-primary dark:border-sand/40' : (row !== 0 ? 'border-t border-primary/25 dark:border-sand/15' : '')}
    `;

    let textClass = isGiven ? "text-primary dark:text-sand" : "text-seafoam-dark dark:text-seafoam";
    if (isSelected) {
        textClass = isGiven ? "text-primary dark:text-sand" : "text-seafoam-dark dark:text-seafoam";
    }

    if (isIncorrect) {
        textClass = "text-coral";
        backgroundClass = "bg-coral-bg dark:bg-coral/20";
    }

    const hintHoverClass = isHintActive && value === 0 && !isGiven ? "hover:bg-beacon/40" : "";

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
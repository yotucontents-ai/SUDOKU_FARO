import React from 'react';
import { Cell as CellType } from '../types';

interface ControlsProps {
    onNumberClick: (num: number) => void;
    onErase: () => void;
    onUndo: () => void;
    onNotesToggle: () => void;
    isNotesMode: boolean;
    isHintActive: boolean;
    canUndo: boolean;
    onGetHintWithAd: () => void;
    isShowingAd: boolean;
    selectedCellNotes: number[];
    selectedCellValue: number | null;
    board: CellType[][];
}

const PencilIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
  </svg>
);

const EraserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.406 4.594l-14.812 14.812m0 0a1.5 1.5 0 01-2.122-2.122l14.812-14.812a1.5 1.5 0 012.122 2.122zM8.378 17.622L4 22l4.378-4.378M19 8.444l-4.378 4.378" />
    </svg>
);


const UndoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6-6m-6 6l6 6" />
    </svg>
);


const VideoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm6.5 1.5a.5.5 0 00-.832.374l-1.5 6a.5.5 0 00.832.374L11 11.236V12a.5.5 0 001 0V8a.5.5 0 00-1 0v.764L7.332 7.126a.5.5 0 00-.832-.374z" />
    </svg>
);

const Controls: React.FC<ControlsProps> = ({ onNumberClick, onErase, onUndo, onNotesToggle, isNotesMode, isHintActive, canUndo, onGetHintWithAd, isShowingAd, selectedCellNotes, selectedCellValue, board }) => {

    const actionButtonClasses = "flex flex-col items-center justify-center p-2 rounded-lg transition-colors duration-200 ";
    const enabledClass = "text-ink-soft hover:bg-sand dark:text-sand/70 dark:hover:bg-primary-dark";
    const disabledClass = "text-ink-soft/30 dark:text-sand/20 cursor-not-allowed";
    const activeClass = "bg-primary text-white dark:bg-seafoam-dark";

    const remainingCount = (num: number) => {
        const placed = board.flat().filter(cell => cell.value === num).length;
        return Math.max(0, 9 - placed);
    };

    return (
        <div className="flex flex-col gap-4 mt-4">
            <div className="grid grid-cols-4 gap-2 text-sm">
                <button onClick={onUndo} className={`${actionButtonClasses} ${canUndo ? enabledClass : disabledClass}`} disabled={!canUndo}>
                    <UndoIcon /><span className="mt-1 font-semibold">Deshacer</span>
                </button>
                 <button onClick={onErase} className={`${actionButtonClasses} ${enabledClass}`}>
                    <EraserIcon /><span className="mt-1 font-semibold">Borrar</span>
                </button>
                <button onClick={onNotesToggle} className={`${actionButtonClasses} ${isNotesMode ? activeClass : enabledClass}`}>
                    <PencilIcon /><span className="mt-1 font-semibold">Notas</span>
                </button>
                <button
                    onClick={onGetHintWithAd}
                    className={`${actionButtonClasses} ${ (isHintActive || isShowingAd) ? disabledClass : 'text-beacon-dark dark:text-beacon hover:bg-sand dark:hover:bg-primary-dark'}`}
                    disabled={isHintActive || isShowingAd}
                >
                    {isShowingAd ? (
                        <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    ) : (
                        <VideoIcon />
                    )}
                    <span className="mt-1 font-semibold">
                        {isShowingAd ? 'Cargando...' : (isHintActive ? 'Usar Pista' : 'Haz Faro')}
                    </span>
                </button>
            </div>
            <div className="grid grid-cols-9 gap-1 sm:gap-2">
                {Array.from({ length: 9 }, (_, i) => i + 1).map(num => {
                    const isNoteActive = isNotesMode && selectedCellNotes.includes(num);
                    const isSelectedValue = !isNotesMode && selectedCellValue === num && selectedCellValue !== 0;
                    const remaining = remainingCount(num);
                    const isDone = remaining === 0;
                    return (
                        <div key={num} className="flex flex-col items-center gap-0.5">
                            <button
                                onClick={(e) => {
                                    onNumberClick(num);
                                    (e.currentTarget as HTMLElement).blur();
                                }}
                                className={`
                                    w-full
                                    ${(isNoteActive || isSelectedValue) ? 'bg-primary text-white dark:bg-seafoam-dark' : isDone ? 'bg-sand text-ink-soft/40 dark:bg-night-deep dark:text-sand/25' : 'bg-white text-primary hover:bg-amber-tint dark:bg-night-deep dark:text-beacon dark:hover:bg-primary-dark'}
                                    font-display font-bold text-2xl sm:text-3xl rounded-lg aspect-square flex items-center justify-center transition-all duration-200 focus:outline-none shadow-md
                                `}
                            >
                                {num}
                            </button>
                            <span className="text-[10px] font-bold text-ink-soft/60 dark:text-sand/40">{remaining} rest.</span>
                        </div>
                    )
                })}
            </div>
        </div>
    );
};

export default Controls;

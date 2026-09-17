import React from 'react';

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


const LightbulbIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

const VideoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm6.5 1.5a.5.5 0 00-.832.374l-1.5 6a.5.5 0 00.832.374L11 11.236V12a.5.5 0 001 0V8a.5.5 0 00-1 0v.764L7.332 7.126a.5.5 0 00-.832-.374z" />
    </svg>
);

const Controls: React.FC<ControlsProps> = ({ onNumberClick, onErase, onUndo, onNotesToggle, isNotesMode, isHintActive, canUndo, onGetHintWithAd, isShowingAd, selectedCellNotes, selectedCellValue }) => {
    
    const actionButtonClasses = "flex flex-col items-center justify-center p-2 rounded-lg transition-colors duration-200 ";
    const enabledClass = "text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700";
    const disabledClass = "text-slate-400 dark:text-slate-500 cursor-not-allowed";
    const activeClass = "bg-indigo-500 text-white dark:bg-indigo-600";

    return (
        <div className="flex flex-col gap-4 mt-4">
            <div className="grid grid-cols-4 gap-2 text-sm">
                <button onClick={onUndo} className={`${actionButtonClasses} ${canUndo ? enabledClass : disabledClass}`} disabled={!canUndo}>
                    <UndoIcon /><span className="mt-1">Undo</span>
                </button>
                 <button onClick={onErase} className={`${actionButtonClasses} ${enabledClass}`}>
                    <EraserIcon /><span className="mt-1">Erase</span>
                </button>
                <button onClick={onNotesToggle} className={`${actionButtonClasses} ${isNotesMode ? activeClass : enabledClass}`}>
                    <PencilIcon /><span className="mt-1">Notes</span>
                </button>
                <button 
                    onClick={onGetHintWithAd} 
                    className={`${actionButtonClasses} ${ (isHintActive || isShowingAd) ? disabledClass : 'text-yellow-600 hover:bg-slate-200 dark:text-yellow-400 dark:hover:bg-slate-700'}`} 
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
                    <span className="mt-1">
                        {isShowingAd ? 'Loading...' : (isHintActive ? 'Use Hint' : 'Get Hint')}
                    </span>
                </button>
            </div>
            <div className="grid grid-cols-9 gap-1 sm:gap-2">
                {Array.from({ length: 9 }, (_, i) => i + 1).map(num => {
                    const isNoteActive = isNotesMode && selectedCellNotes.includes(num);
                    const isSelectedValue = !isNotesMode && selectedCellValue === num && selectedCellValue !== 0;
                    return (
                        <button
                            key={num}
                            onClick={(e) => {
                                onNumberClick(num);
                                (e.currentTarget as HTMLElement).blur();
                            }}
                            className={`
                                ${(isNoteActive || isSelectedValue) ? 'bg-indigo-500 text-white dark:bg-indigo-600' : 'bg-slate-100 text-blue-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-cyan-400 dark:hover:bg-slate-700'}
                                font-bold text-2xl sm:text-3xl rounded-lg aspect-square flex items-center justify-center transition-all duration-200 focus:outline-none shadow-md
                            `}
                        >
                            {num}
                        </button>
                    )
                })}
            </div>
        </div>
    );
};

export default Controls;
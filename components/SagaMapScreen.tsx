import React, { useState } from 'react';
import { Difficulty, PlayerProgress, SagaLevel } from '../types';
import { LIGHTHOUSES, SAGA_LEVELS, getLevelsForLighthouse, getLighthouseById } from '../services/saga';

interface SagaMapScreenProps {
    progress: PlayerProgress;
    onPlayLevel: (level: SagaLevel) => void;
}

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-3.5 w-3.5 ${filled ? 'text-beacon' : 'text-sand-dark dark:text-night-deep'}`} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.363 1.118l1.287 3.957c.3.922-.755 1.688-1.538 1.118L10.6 15.585a1 1 0 00-1.176 0l-3.366 2.447c-.783.57-1.838-.196-1.538-1.118l1.286-3.957a1 1 0 00-.363-1.118L2.075 9.392c-.782-.57-.38-1.81.588-1.81H6.83a1 1 0 00.95-.69l1.27-3.958z" />
    </svg>
);

const BeaconIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3 6h-6l3-6zM9 8h6l2 12H7L9 8zm-1 4h8" />
    </svg>
);

const PlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M6 4l10 6-10 6V4z" />
    </svg>
);

const difficultyLabel = (d: Difficulty) => {
    if (d === Difficulty.Easy) return 'Aguas Calmas';
    if (d === Difficulty.Medium) return 'Brisa Media';
    return 'Alerta de Galerna';
};

type NodeStatus = 'completed' | 'current' | 'locked';

const nodeStatus = (level: SagaLevel, progress: PlayerProgress): NodeStatus => {
    if (level.id < progress.currentLevelId) return 'completed';
    if (level.id === progress.currentLevelId) return 'current';
    return 'locked';
};

const LevelNode: React.FC<{
    level: SagaLevel;
    status: NodeStatus;
    stars: number;
    align: 'left' | 'right' | 'center';
    isSelected: boolean;
    onSelect: () => void;
}> = ({ level, status, stars, align, isSelected, onSelect }) => {
    const alignClass = align === 'left' ? 'self-start ml-4' : align === 'right' ? 'self-end mr-4' : 'self-center';

    return (
        <div className={`relative flex flex-col items-center ${alignClass}`}>
            {status === 'completed' && (
                <div className="flex items-center gap-0.5 mb-1 bg-sand dark:bg-night-deep px-1.5 py-0.5 rounded-full shadow-sm">
                    {[1, 2, 3].map(i => <StarIcon key={i} filled={i <= stars} />)}
                </div>
            )}
            <button
                onClick={status !== 'locked' ? onSelect : undefined}
                disabled={status === 'locked'}
                className={`relative w-16 h-16 rounded-full font-display font-bold text-xl flex items-center justify-center transition-all
                    ${status === 'locked' ? 'bg-sand-dark dark:bg-night-deep text-ink-soft/60 dark:text-sand/40 cursor-not-allowed shadow-[0_4px_0_rgba(0,0,0,0.08)]' : ''}
                    ${status === 'completed' ? 'bg-white dark:bg-primary-dark text-primary dark:text-sand shadow-[0_5px_0_#c3c6cf] dark:shadow-[0_5px_0_#04101c] active:translate-y-1 active:shadow-none' : ''}
                    ${status === 'current' ? 'bg-gradient-to-b from-beacon to-beacon-dark text-primary shadow-[0_6px_0_#8a5c14] active:translate-y-1 active:shadow-none ring-4 ring-beacon/40' : ''}
                    ${isSelected ? 'scale-105' : ''}
                `}
            >
                {status === 'locked' ? <LockIcon /> : level.id}
                {status === 'current' && (
                    <span className="absolute -inset-1 rounded-full bg-beacon/20 animate-ping pointer-events-none" />
                )}
            </button>
            <span className={`font-body text-[11px] font-bold mt-1 px-2 py-0.5 rounded-full text-center max-w-[6rem] leading-tight
                ${status === 'locked' ? 'text-ink-soft/60 dark:text-sand/40' : 'bg-sand dark:bg-night-deep text-ink-soft dark:text-sand/80'}`}
            >
                {level.name}
            </span>
        </div>
    );
};

const SagaMapScreen: React.FC<SagaMapScreenProps> = ({ progress, onPlayLevel }) => {
    const [selectedLevelId, setSelectedLevelId] = useState<number | null>(progress.currentLevelId);
    const selectedLevel = SAGA_LEVELS.find(l => l.id === selectedLevelId) ?? null;
    const selectedLighthouse = selectedLevel ? getLighthouseById(selectedLevel.lighthouseId) : null;

    const aligns: ('left' | 'center' | 'right')[] = ['left', 'center', 'right'];

    return (
        <div className="flex flex-col w-full">
            <div className="px-4 pt-4">
                <div className="flex items-center justify-between mb-1">
                    <h1 className="font-display text-2xl font-bold text-primary dark:text-sand">Camino del Farero</h1>
                    <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1 bg-white dark:bg-night-deep px-2.5 py-1 rounded-full text-beacon-dark dark:text-beacon font-bold text-sm shadow-sm">
                            🐚 {progress.coins}
                        </span>
                        <span className="flex items-center gap-1 bg-white dark:bg-night-deep px-2.5 py-1 rounded-full text-seafoam-dark dark:text-seafoam font-bold text-sm shadow-sm">
                            🔥 {progress.streakDays}
                        </span>
                    </div>
                </div>
                <p className="text-sm text-ink-soft dark:text-sand/70">Resolvé sudokus para restaurar faros reales, uno por uno.</p>
            </div>

            {LIGHTHOUSES.map(lighthouse => {
                const levels = getLevelsForLighthouse(lighthouse.id);
                const piecesFound = lighthouse.pieces.filter(p => progress.unlockedPieceIds.includes(p.id)).length;
                return (
                    <div key={lighthouse.id} className="mt-6">
                        <div className="mx-4 bg-primary dark:bg-primary-dark rounded-xl p-3 flex items-center gap-3 text-white shadow-md">
                            <BeaconIcon />
                            <div className="flex-1 min-w-0">
                                <h2 className="font-display font-bold text-base truncate">{lighthouse.name}</h2>
                                <p className="text-xs text-white/70 truncate">{lighthouse.location} · {lighthouse.year}</p>
                            </div>
                            <span className="font-bold text-sm text-beacon shrink-0">{piecesFound}/{lighthouse.pieces.length} piezas</span>
                        </div>
                        <div className="flex flex-col gap-6 mt-6 px-2">
                            {levels.map((level, i) => (
                                <LevelNode
                                    key={level.id}
                                    level={level}
                                    status={nodeStatus(level, progress)}
                                    stars={progress.levelResults[level.id]?.stars ?? 0}
                                    align={aligns[i % aligns.length]}
                                    isSelected={selectedLevelId === level.id}
                                    onSelect={() => setSelectedLevelId(level.id)}
                                />
                            ))}
                        </div>
                    </div>
                );
            })}

            {selectedLevel && selectedLighthouse && nodeStatus(selectedLevel, progress) !== 'locked' && (
                <div className="sticky bottom-20 inset-x-0 px-4 mt-6 z-30">
                    <div className="bg-white/95 dark:bg-primary-dark/95 backdrop-blur-md rounded-2xl p-4 shadow-[0_12px_36px_rgba(0,37,71,0.18)] flex flex-col gap-2 border-t border-sand-dark dark:border-white/10">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-1.5">
                                    <span className="bg-sand dark:bg-night-deep text-ink-soft dark:text-sand/80 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Nivel {selectedLevel.id}</span>
                                    <span className="bg-tide dark:bg-seafoam-dark/40 text-primary dark:text-seafoam text-[10px] font-bold px-2 py-0.5 rounded-full">{difficultyLabel(selectedLevel.difficulty)}</span>
                                </div>
                                <h3 className="font-display text-lg font-bold text-primary dark:text-sand mt-1">{selectedLevel.name}</h3>
                            </div>
                            <div className="text-right">
                                <span className="block text-[10px] uppercase text-ink-soft dark:text-sand/60">Premio</span>
                                <span className="font-bold text-sm text-beacon-dark dark:text-beacon">🐚 +{selectedLevel.coinReward}</span>
                            </div>
                        </div>
                        <button
                            onClick={() => onPlayLevel(selectedLevel)}
                            className="w-full bg-gradient-to-r from-beacon to-beacon-dark text-primary py-3 rounded-xl font-display font-bold shadow-[0_5px_0_#8a5c14] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2 transition-all"
                        >
                            <PlayIcon /> Jugar Nivel {selectedLevel.id}
                        </button>
                    </div>
                </div>
            )}
            <div className="h-4" />
        </div>
    );
};

export default SagaMapScreen;

import React, { useEffect, useRef, useState } from 'react';
import { Difficulty, PlayerProgress, SagaLevel } from '../types';
import { LIGHTHOUSES, SAGA_LEVELS, getLevelsForLighthouse, getLighthouseById } from '../services/saga';
import PieceIcon from './PieceIcon';

interface SagaMapScreenProps {
    progress: PlayerProgress;
    onPlayLevel: (level: SagaLevel) => void;
}

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

const SmallLockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-3.5 w-3.5 ${filled ? 'text-beacon' : 'text-sand-dark dark:text-night-deep'}`} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.363 1.118l1.287 3.957c.3.922-.755 1.688-1.538 1.118L10.6 15.585a1 1 0 00-1.176 0l-3.366 2.447c-.783.57-1.838-.196-1.538-1.118l1.286-3.957a1 1 0 00-.363-1.118L2.075 9.392c-.782-.57-.38-1.81.588-1.81H6.83a1 1 0 00.95-.69l1.27-3.958z" />
    </svg>
);

const BeaconIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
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

// Winding-path layout for a 4-level lighthouse section, bottom-to-top.
const PATH_HEIGHT = 580;
const NODE_SPOTS = [
    { xPct: 58, bottom: 30 },
    { xPct: 82, bottom: 190 },
    { xPct: 24, bottom: 350 },
    { xPct: 62, bottom: 510 },
];
const PATH_D = 'M58,550 C76,500 90,460 82,390 C74,320 20,300 24,230 C28,170 66,150 62,70';

const LevelNode: React.FC<{
    level: SagaLevel;
    status: NodeStatus;
    stars: number;
    spot: { xPct: number; bottom: number };
    isSelected: boolean;
    onSelect: () => void;
    nodeRef?: React.RefObject<HTMLDivElement>;
}> = ({ level, status, stars, spot, isSelected, onSelect, nodeRef }) => {
    return (
        <div
            ref={nodeRef}
            className="absolute flex flex-col items-center -translate-x-1/2"
            style={{ left: `${spot.xPct}%`, bottom: `${spot.bottom}px` }}
        >
            {status === 'current' && (
                <div className="relative -mb-3 flex flex-col items-center animate-bounce">
                    <div className="w-11 h-11 rounded-full bg-beacon p-0.5 shadow-[0_4px_14px_rgba(229,169,60,0.6)]">
                        <img src="/farero-avatar.png" alt="El Farero" className="w-full h-full rounded-full object-cover" />
                    </div>
                    <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[7px] border-t-beacon -mt-0.5" />
                </div>
            )}
            {status === 'completed' && (
                <div className="flex items-center gap-0.5 mb-1 bg-white dark:bg-night-deep px-1.5 py-0.5 rounded-full shadow-sm">
                    {[1, 2, 3].map(i => <StarIcon key={i} filled={i <= stars} />)}
                </div>
            )}
            <button
                onClick={status !== 'locked' ? onSelect : undefined}
                disabled={status === 'locked'}
                className={`relative w-16 h-16 rounded-full font-display font-bold text-xl flex items-center justify-center transition-all z-10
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
            <span
                onClick={status !== 'locked' ? onSelect : undefined}
                className={`font-body text-[11px] font-bold mt-1 px-2 py-0.5 rounded-full text-center max-w-[6.5rem] leading-tight whitespace-nowrap
                ${status === 'locked' ? 'text-ink-soft/60 dark:text-sand/40' : status === 'current' ? 'bg-beacon text-primary cursor-pointer' : 'bg-white dark:bg-night-deep text-ink-soft dark:text-sand/80 shadow-sm cursor-pointer'}`}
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
    const currentNodeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const t = window.setTimeout(() => {
            currentNodeRef.current?.scrollIntoView({ block: 'center', behavior: 'auto' });
        }, 50);
        return () => window.clearTimeout(t);
    }, [progress.currentLevelId]);

    // El farero avanza de abajo hacia arriba: el faro activo va al fondo de la
    // pantalla y los siguientes (aún bloqueados) quedan más arriba.
    const orderedLighthouses = [...LIGHTHOUSES].reverse();

    return (
        <div className="flex flex-col w-full pb-48">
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

            {orderedLighthouses.map(lighthouse => {
                const levels = getLevelsForLighthouse(lighthouse.id);
                const piecesFound = lighthouse.pieces.filter(p => progress.unlockedPieceIds.includes(p.id)).length;
                const isComplete = piecesFound === lighthouse.pieces.length;
                const percent = Math.round((piecesFound / lighthouse.pieces.length) * 100);
                const nextPiece = lighthouse.pieces.find(p => !progress.unlockedPieceIds.includes(p.id));
                const isStarted = levels.some(l => nodeStatus(l, progress) !== 'locked');

                return (
                    <div key={lighthouse.id} className="mt-6">
                        <div className="mx-4 bg-primary dark:bg-primary-dark rounded-xl p-3.5 flex flex-col gap-3 text-white shadow-md relative overflow-hidden">
                            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-beacon/10 rounded-full blur-xl pointer-events-none" />
                            <div className="flex items-center justify-between relative z-10">
                                <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-beacon">
                                    {isComplete ? '✓ Restaurado' : isStarted ? '⚒ En Construcción' : '🔒 Por Descubrir'}
                                </span>
                                <span className="flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded-full text-[11px] font-bold">
                                    {piecesFound} / {lighthouse.pieces.length} Piezas
                                </span>
                            </div>
                            <div className="flex items-center gap-3 relative z-10">
                                <div className="w-16 h-16 rounded-xl bg-primary-dark/60 flex items-center justify-center shrink-0 text-beacon shadow-inner">
                                    <BeaconIcon />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-1">
                                        <h2 className="font-display font-bold text-base truncate">{lighthouse.name}</h2>
                                        <span className="text-beacon font-bold text-sm shrink-0">{percent}%</span>
                                    </div>
                                    <p className="text-xs text-white/70 truncate">{lighthouse.location} · {lighthouse.year}</p>
                                    {!isComplete && isStarted && nextPiece && (
                                        <p className="text-[11px] text-beacon/90 truncate mt-0.5">Siguiente hito: {nextPiece.name}</p>
                                    )}
                                    <div className="w-full bg-white/15 rounded-full h-2 mt-1.5 overflow-hidden">
                                        <div className="bg-gradient-to-r from-beacon-dark to-beacon rounded-full h-full transition-all duration-700" style={{ width: `${percent}%` }} />
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-1.5 relative z-10">
                                {lighthouse.pieces.map(piece => {
                                    const owned = progress.unlockedPieceIds.includes(piece.id);
                                    const isNext = !owned && piece.id === nextPiece?.id && isStarted;
                                    return (
                                        <span
                                            key={piece.id}
                                            className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold truncate
                                                ${owned ? 'bg-white/10 text-white' : isNext ? 'bg-beacon/25 text-beacon' : 'bg-white/5 text-white/40'}`}
                                        >
                                            {owned ? <CheckIcon /> : <SmallLockIcon />}
                                            <span className="truncate max-w-[4.5rem]">{piece.name.split(' ')[0]}</span>
                                        </span>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="relative w-full mt-2" style={{ height: `${PATH_HEIGHT}px` }}>
                            <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox={`0 0 100 ${PATH_HEIGHT}`}>
                                <path d={PATH_D} fill="none" stroke="currentColor" className="text-sand-dark dark:text-white/10" strokeWidth="10" strokeDasharray="1 9" strokeLinecap="round" />
                                <path d={PATH_D} fill="none" stroke="currentColor" className="text-primary/25 dark:text-beacon/20" strokeWidth="3" strokeDasharray="5 7" strokeLinecap="round" />
                            </svg>
                            {levels.map((level, i) => {
                                const status = nodeStatus(level, progress);
                                return (
                                    <LevelNode
                                        key={level.id}
                                        level={level}
                                        status={status}
                                        stars={progress.levelResults[level.id]?.stars ?? 0}
                                        spot={NODE_SPOTS[i]}
                                        isSelected={selectedLevelId === level.id}
                                        onSelect={() => setSelectedLevelId(level.id)}
                                        nodeRef={status === 'current' ? currentNodeRef : undefined}
                                    />
                                );
                            })}
                        </div>
                    </div>
                );
            })}

            {selectedLevel && selectedLighthouse && nodeStatus(selectedLevel, progress) !== 'locked' && (() => {
                const status = nodeStatus(selectedLevel, progress);
                const piece = selectedLighthouse.pieces.find(p => p.id === selectedLevel.pieceId);
                const stars = progress.levelResults[selectedLevel.id]?.stars ?? 0;

                if (status === 'completed' && piece) {
                    return (
                        <div className="fixed bottom-[4.75rem] inset-x-0 px-4 z-30 pointer-events-none">
                            <div className="max-w-lg mx-auto bg-white/95 dark:bg-primary-dark/95 backdrop-blur-md rounded-2xl p-4 shadow-[0_12px_36px_rgba(0,37,71,0.25)] flex items-center gap-3 border border-sand-dark dark:border-white/10 pointer-events-auto">
                                <div className="w-16 h-16 rounded-xl bg-gradient-to-b from-primary to-primary-dark flex items-center justify-center shrink-0 text-beacon shadow-inner">
                                    <PieceIcon kind={piece.kind} className="h-8 w-8" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                        <span className="bg-sand dark:bg-night-deep text-ink-soft dark:text-sand/80 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Nivel {selectedLevel.id}</span>
                                        <span className="flex gap-0.5">{[1, 2, 3].map(i => <StarIcon key={i} filled={i <= stars} />)}</span>
                                    </div>
                                    <h3 className="font-display font-bold text-primary dark:text-sand truncate">{piece.name}</h3>
                                    <p className="text-xs text-ink-soft dark:text-sand/60 truncate">{piece.detail}</p>
                                </div>
                                <button
                                    onClick={() => onPlayLevel(selectedLevel)}
                                    title="Volver a jugar este nivel"
                                    className="shrink-0 p-2.5 rounded-full bg-sand dark:bg-night-deep text-primary dark:text-beacon hover:opacity-80 transition-opacity"
                                >
                                    <PlayIcon />
                                </button>
                            </div>
                        </div>
                    );
                }

                return (
                    <div className="fixed bottom-[4.75rem] inset-x-0 px-4 z-30 pointer-events-none">
                        <div className="max-w-lg mx-auto bg-white/95 dark:bg-primary-dark/95 backdrop-blur-md rounded-2xl p-4 shadow-[0_12px_36px_rgba(0,37,71,0.25)] flex flex-col gap-2 border border-sand-dark dark:border-white/10 pointer-events-auto">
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
                );
            })()}
        </div>
    );
};

export default SagaMapScreen;

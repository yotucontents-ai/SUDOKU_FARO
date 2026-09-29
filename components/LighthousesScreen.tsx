import React, { useState } from 'react';
import { PlayerProgress } from '../types';
import { LIGHTHOUSES, SAGA_LEVELS, getLevelById, getLevelsForLighthouse } from '../services/saga';

interface LighthousesScreenProps {
    progress: PlayerProgress;
    onGoToCamino: () => void;
}

const CheckBadge = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

const CircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <circle cx="12" cy="12" r="8" />
    </svg>
);

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

const BeaconIcon: React.FC<{ className?: string }> = ({ className = 'h-8 w-8' }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3 6h-6l3-6zM9 8h6l2 12H7L9 8zm-1 4h8" />
    </svg>
);

const BookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z" />
    </svg>
);

const LighthousesScreen: React.FC<LighthousesScreenProps> = ({ progress, onGoToCamino }) => {
    const [historyOpenId, setHistoryOpenId] = useState<string | null>(null);
    const totalPieces = LIGHTHOUSES.reduce((sum, l) => sum + l.pieces.length, 0);
    const totalFound = progress.unlockedPieceIds.length;
    const restoredCount = LIGHTHOUSES.filter(l => l.pieces.every(p => progress.unlockedPieceIds.includes(p.id))).length;
    const percent = totalPieces ? Math.round((totalFound / totalPieces) * 100) : 0;

    const activeLevel = getLevelById(progress.currentLevelId);
    const featuredId = activeLevel?.lighthouseId ?? null;
    const featured = featuredId ? LIGHTHOUSES.find(l => l.id === featuredId) ?? null : null;
    const restLighthouses = LIGHTHOUSES.filter(l => l.id !== featuredId);

    return (
        <div className="flex flex-col w-full px-4 pt-4 pb-6 gap-4">
            <div>
                <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-beacon-dark dark:text-beacon">
                    ⚒ Taller del Guardafaros
                </span>
                <h1 className="font-display text-2xl font-bold text-primary dark:text-sand mt-0.5">Faros del Mundo</h1>
                <p className="text-sm text-ink-soft dark:text-sand/70 mt-1">Restaurá maravillas de la ingeniería marítima resolviendo sudokus sin errores.</p>
            </div>

            <div className="bg-white dark:bg-night-deep rounded-xl p-4 shadow-sm space-y-2">
                <div className="flex justify-between items-end">
                    <div>
                        <span className="text-xs uppercase font-bold text-ink-soft dark:text-sand/60">Progreso de Restauración</span>
                        <div className="font-display text-lg font-bold text-primary dark:text-sand mt-0.5">{restoredCount} de {LIGHTHOUSES.length} Faros Reales</div>
                    </div>
                    <div className="text-right">
                        <span className="text-sm font-bold text-beacon-dark dark:text-beacon">{totalFound} / {totalPieces} Piezas</span>
                        <div className="text-xs text-ink-soft dark:text-sand/60 font-medium">{percent}% Total</div>
                    </div>
                </div>
                <div className="w-full h-3 bg-sand dark:bg-primary-dark rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-beacon-dark to-beacon rounded-full transition-all duration-700" style={{ width: `${percent}%` }} />
                </div>
            </div>

            {featured && (() => {
                const found = featured.pieces.filter(p => progress.unlockedPieceIds.includes(p.id)).length;
                const total = featured.pieces.length;
                const isComplete = found === total;
                const nextPiece = featured.pieces.find(p => !progress.unlockedPieceIds.includes(p.id));
                const nextLevel = SAGA_LEVELS.find(l => l.lighthouseId === featured.id && l.pieceId === nextPiece?.id);
                const historyOpen = historyOpenId === featured.id;

                return (
                    <div className="bg-primary dark:bg-primary-dark text-white rounded-xl overflow-hidden shadow-md relative">
                        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />
                        <div className="p-4 flex flex-col gap-3 relative z-10">
                            <div className="flex items-center justify-between">
                                <span className="inline-flex items-center gap-1 bg-white/15 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] text-seafoam font-bold">
                                    {isComplete ? '✓ Restaurado' : '⚒ En Construcción Activa'}
                                </span>
                                <span className="text-[11px] text-beacon font-semibold tracking-wide">{featured.location}</span>
                            </div>
                            <div>
                                <h2 className="font-display text-lg text-white font-bold leading-snug">{featured.name}</h2>
                                <p className="text-xs text-white/70 mt-0.5">{featured.description}</p>
                            </div>

                            <div className="relative w-full h-28 rounded-lg overflow-hidden bg-primary-dark/60 shadow-inner my-1 flex flex-col items-center justify-center">
                                <div className="relative flex items-center justify-center">
                                    <div className="absolute w-14 h-14 bg-beacon/30 rounded-full animate-ping pointer-events-none" />
                                    <div className="w-11 h-11 rounded-full bg-beacon text-primary flex items-center justify-center shadow-lg shadow-beacon/40">
                                        <BeaconIcon className="h-6 w-6" />
                                    </div>
                                </div>
                                <span className="text-[10px] text-beacon mt-1.5 font-bold tracking-wider uppercase bg-primary/70 px-2 py-0.5 rounded backdrop-blur-sm max-w-[90%] truncate">
                                    {isComplete ? '¡Restauración Completa!' : `Próxima pieza: ${nextPiece?.name ?? ''}`}
                                </span>
                                <div className="absolute bottom-2 left-2 bg-white/15 backdrop-blur-md px-2.5 py-1 rounded-full text-white text-[11px] font-bold flex items-center gap-1.5">
                                    ⚙ {found} de {total} Piezas Montadas
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                {featured.pieces.map(piece => {
                                    const owned = progress.unlockedPieceIds.includes(piece.id);
                                    const isNext = !owned && piece.id === nextPiece?.id;
                                    return (
                                        <div key={piece.id} className="flex items-center justify-between p-2.5 rounded-lg bg-white/10 backdrop-blur-sm">
                                            <div className="flex items-center gap-2.5 min-w-0">
                                                {owned ? (
                                                    <span className="text-seafoam shrink-0"><CheckBadge /></span>
                                                ) : (
                                                    <span className="text-white/40 shrink-0"><CircleIcon /></span>
                                                )}
                                                <div className="flex flex-col min-w-0">
                                                    <span className="text-sm text-white font-semibold truncate">{piece.name}</span>
                                                    <span className="text-[11px] text-white/50 truncate">
                                                        {owned ? piece.detail : isNext ? `Recompensa: Nivel ${nextLevel?.id ?? '?'}` : 'Aún por descubrir'}
                                                    </span>
                                                </div>
                                            </div>
                                            {owned && <span className="text-[10px] text-seafoam bg-seafoam/20 px-2 py-0.5 rounded font-bold shrink-0">Lista</span>}
                                            {isNext && (
                                                <button onClick={onGoToCamino} className="text-[10px] text-primary bg-beacon hover:bg-beacon-dark px-2.5 py-1 rounded font-bold shadow-sm transition-transform active:scale-95 shrink-0">
                                                    Conseguir
                                                </button>
                                            )}
                                            {!owned && !isNext && <span className="text-[10px] text-white/40 bg-white/10 px-2 py-0.5 rounded shrink-0">Bloqueada</span>}
                                        </div>
                                    );
                                })}
                            </div>

                            <button
                                onClick={() => setHistoryOpenId(historyOpen ? null : featured.id)}
                                className="w-full mt-1 bg-beacon text-primary font-display font-bold py-3 rounded-lg shadow-md hover:bg-beacon-dark active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
                            >
                                <BookIcon /> {historyOpen ? 'Ocultar historia' : 'Ver detalles históricos del Faro'}
                            </button>
                            {historyOpen && (
                                <p className="text-xs italic text-white/70 -mt-1">{featured.quote}</p>
                            )}
                        </div>
                    </div>
                );
            })()}

            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-primary dark:text-sand">Catálogo de Costas</h3>
                    <span className="text-xs text-ink-soft dark:text-sand/60">{LIGHTHOUSES.length} Faros registrados</span>
                </div>

                {restLighthouses.map(lighthouse => {
                    const found = lighthouse.pieces.filter(p => progress.unlockedPieceIds.includes(p.id)).length;
                    const total = lighthouse.pieces.length;
                    const levels = getLevelsForLighthouse(lighthouse.id);
                    const isLocked = found === 0 && progress.currentLevelId < levels[0].id;
                    const isComplete = found === total;
                    const historyOpen = historyOpenId === lighthouse.id;

                    if (isComplete) {
                        return (
                            <div key={lighthouse.id} className="bg-white dark:bg-night-deep rounded-xl p-3.5 shadow-sm">
                                <div className="flex items-center gap-3">
                                    <div className="w-14 h-14 rounded-lg bg-primary text-beacon shrink-0 flex items-center justify-center">
                                        <BeaconIcon className="h-7 w-7" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-[10px] font-bold text-seafoam-dark dark:text-seafoam uppercase tracking-wider">¡Completado! · Niveles {levels[0].id}-{levels[levels.length - 1].id}</span>
                                            <span className="text-xs font-bold text-beacon-dark dark:text-beacon shrink-0">{found}/{total}</span>
                                        </div>
                                        <h4 className="font-display font-bold text-primary dark:text-sand truncate">{lighthouse.name}</h4>
                                        <p className="text-xs text-ink-soft dark:text-sand/60 truncate">{lighthouse.location} · {lighthouse.year}</p>
                                    </div>
                                    <button
                                        onClick={() => setHistoryOpenId(historyOpen ? null : lighthouse.id)}
                                        className="w-9 h-9 rounded-full bg-sand dark:bg-primary-dark text-primary dark:text-beacon flex items-center justify-center hover:opacity-80 transition-opacity shrink-0"
                                        title="Ver historia"
                                    >
                                        <BookIcon />
                                    </button>
                                </div>
                                {historyOpen && (
                                    <div className="mt-3 bg-seafoam/10 border border-seafoam/25 rounded-lg p-3">
                                        <p className="text-xs text-ink dark:text-sand/80 leading-snug">{lighthouse.description}</p>
                                        <p className="text-[11px] italic text-ink-soft dark:text-sand/50 mt-1.5">{lighthouse.quote}</p>
                                    </div>
                                )}
                            </div>
                        );
                    }

                    return (
                        <div key={lighthouse.id} className={`rounded-xl p-3.5 flex items-center gap-3 ${isLocked ? 'bg-sand dark:bg-night-deep/60 opacity-80' : 'bg-white dark:bg-night-deep shadow-sm'}`}>
                            <div className={`w-14 h-14 rounded-lg shrink-0 flex items-center justify-center ${isLocked ? 'bg-sand-dark dark:bg-primary-dark text-ink-soft/50 dark:text-sand/30' : 'bg-primary text-beacon'}`}>
                                {isLocked ? <LockIcon /> : <BeaconIcon className="h-7 w-7" />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <span className="text-[10px] font-bold uppercase text-ink-soft/70 dark:text-sand/40 tracking-wider">{lighthouse.location}</span>
                                <h4 className={`font-display font-bold truncate ${isLocked ? 'text-ink-soft dark:text-sand/60' : 'text-primary dark:text-sand'}`}>{lighthouse.name}</h4>
                                <p className="text-xs text-ink-soft dark:text-sand/60 truncate">{isLocked ? lighthouse.description : `${found}/${total} piezas recolectadas`}</p>
                            </div>
                            <span className="shrink-0 bg-sand dark:bg-primary-dark px-2.5 py-1 rounded-full text-ink-soft dark:text-sand/70 text-[11px] font-bold">
                                {isLocked ? `Nivel ${levels[0].id}` : `${Math.round((found / total) * 100)}%`}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default LighthousesScreen;

import React from 'react';
import { PlayerProgress } from '../types';
import { LIGHTHOUSES, getLevelsForLighthouse } from '../services/saga';
import PieceIcon from './PieceIcon';

interface LighthousesScreenProps {
    progress: PlayerProgress;
}

const CheckBadge = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

const BeaconIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3 6h-6l3-6zM9 8h6l2 12H7L9 8zm-1 4h8" />
    </svg>
);

const LighthousesScreen: React.FC<LighthousesScreenProps> = ({ progress }) => {
    const totalPieces = LIGHTHOUSES.reduce((sum, l) => sum + l.pieces.length, 0);
    const totalFound = progress.unlockedPieceIds.length;
    const restoredCount = LIGHTHOUSES.filter(l => l.pieces.every(p => progress.unlockedPieceIds.includes(p.id))).length;

    return (
        <div className="flex flex-col w-full px-4 pt-4 pb-6 gap-4">
            <div>
                <h1 className="font-display text-2xl font-bold text-primary dark:text-sand">Faros &amp; Piezas</h1>
                <p className="text-sm text-ink-soft dark:text-sand/70 mt-1">Restaurá maravillas de la ingeniería marítima resolviendo sudokus sin errores.</p>
            </div>

            <div className="bg-white dark:bg-night-deep rounded-xl p-4 shadow-sm space-y-2">
                <div className="flex justify-between items-end">
                    <div>
                        <span className="text-xs uppercase font-bold text-ink-soft dark:text-sand/60">Restauración total</span>
                        <div className="font-display text-lg font-bold text-primary dark:text-sand mt-0.5">{restoredCount} de {LIGHTHOUSES.length} Faros</div>
                    </div>
                    <div className="text-right">
                        <span className="text-sm font-bold text-beacon-dark dark:text-beacon">{totalFound} / {totalPieces} Piezas</span>
                    </div>
                </div>
                <div className="w-full h-3 bg-sand dark:bg-primary-dark rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-beacon to-beacon-dark rounded-full transition-all duration-700" style={{ width: `${totalPieces ? (totalFound / totalPieces) * 100 : 0}%` }} />
                </div>
            </div>

            <div className="flex flex-col gap-3">
                {LIGHTHOUSES.map(lighthouse => {
                    const found = lighthouse.pieces.filter(p => progress.unlockedPieceIds.includes(p.id)).length;
                    const total = lighthouse.pieces.length;
                    const levels = getLevelsForLighthouse(lighthouse.id);
                    const isLocked = found === 0 && progress.currentLevelId < levels[0].id;
                    const isComplete = found === total;

                    return (
                        <div key={lighthouse.id} className={`rounded-xl p-4 shadow-sm ${isLocked ? 'bg-sand dark:bg-night-deep opacity-70' : 'bg-white dark:bg-night-deep'}`}>
                            <div className="flex items-start gap-3">
                                <div className={`w-14 h-14 rounded-lg flex items-center justify-center shrink-0 ${isLocked ? 'bg-sand-dark dark:bg-primary-dark text-ink-soft/50 dark:text-sand/30' : 'bg-primary text-beacon'}`}>
                                    <BeaconIcon />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="font-display font-bold text-primary dark:text-sand truncate">{lighthouse.name}</h3>
                                        {isComplete && <span className="text-[10px] font-bold text-seafoam-dark dark:text-seafoam bg-seafoam/15 px-2 py-0.5 rounded-full shrink-0">Restaurado</span>}
                                        {!isComplete && !isLocked && <span className="text-[10px] font-bold text-beacon-dark dark:text-beacon bg-beacon/15 px-2 py-0.5 rounded-full shrink-0">En Restauración</span>}
                                        {isLocked && <span className="text-[10px] font-bold text-ink-soft dark:text-sand/50 bg-sand-dark dark:bg-primary-dark px-2 py-0.5 rounded-full shrink-0">Bloqueado</span>}
                                    </div>
                                    <p className="text-xs text-ink-soft dark:text-sand/60 mt-0.5">{lighthouse.location} · {lighthouse.year}</p>
                                    {!isLocked && !isComplete && <p className="text-xs text-ink-soft dark:text-sand/70 mt-1.5 italic">{lighthouse.quote}</p>}
                                </div>
                            </div>

                            {isComplete && (
                                <div className="mt-3 bg-seafoam/10 border border-seafoam/25 rounded-lg p-3">
                                    <span className="block text-[10px] font-bold uppercase text-seafoam-dark dark:text-seafoam tracking-wide mb-1">Historia del Faro</span>
                                    <p className="text-xs text-ink dark:text-sand/80 leading-snug">{lighthouse.description}</p>
                                    <p className="text-[11px] italic text-ink-soft dark:text-sand/50 mt-1.5">{lighthouse.quote}</p>
                                </div>
                            )}

                            {!isLocked && (
                                <div className="mt-3 grid grid-cols-2 gap-2">
                                    {lighthouse.pieces.map(piece => {
                                        const owned = progress.unlockedPieceIds.includes(piece.id);
                                        return (
                                            <div key={piece.id} className={`flex items-center gap-2 p-2 rounded-lg text-sm ${owned ? 'bg-sand dark:bg-primary-dark/40' : ''}`}>
                                                <div className={`relative shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${owned ? 'bg-primary text-beacon' : 'bg-sand-dark dark:bg-primary-dark text-ink-soft/40 dark:text-sand/25'}`}>
                                                    <PieceIcon kind={piece.kind} className="h-4 w-4" />
                                                    {owned && <span className="absolute -right-1 -bottom-1 w-4 h-4 rounded-full bg-seafoam flex items-center justify-center"><CheckBadge /></span>}
                                                </div>
                                                <div className="min-w-0">
                                                    <span className={`block truncate font-semibold ${owned ? 'text-ink dark:text-sand' : 'text-ink-soft/60 dark:text-sand/35'}`}>{piece.name}</span>
                                                    {owned && <span className="block text-[11px] text-ink-soft dark:text-sand/50 truncate">{piece.detail}</span>}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default LighthousesScreen;

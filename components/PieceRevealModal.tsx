import React, { useState } from 'react';
import { LighthousePiece } from '../types';
import PieceIcon, { pieceKindLabel } from './PieceIcon';

interface PieceRevealModalProps {
    levelId: number;
    levelName: string;
    stars: number;
    piece: LighthousePiece;
    onClose: () => void;
    onReplay: () => void;
}

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${filled ? 'text-beacon' : 'text-sand-dark dark:text-night-deep'}`} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.363 1.118l1.287 3.957c.3.922-.755 1.688-1.538 1.118L10.6 15.585a1 1 0 00-1.176 0l-3.366 2.447c-.783.57-1.838-.196-1.538-1.118l1.286-3.957a1 1 0 00-.363-1.118L2.075 9.392c-.782-.57-.38-1.81.588-1.81H6.83a1 1 0 00.95-.69l1.27-3.958z" />
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const TapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 11.5V6a1.5 1.5 0 013 0v5m0-1V4.5a1.5 1.5 0 013 0V10m0-.5V7a1.5 1.5 0 013 0v7c0 3-2 6-6 6s-5.5-2-6.5-3.5L4 13.5a1.4 1.4 0 012-1.8l1 .8" />
    </svg>
);

const PieceRevealModal: React.FC<PieceRevealModalProps> = ({ levelId, levelName, stars, piece, onClose, onReplay }) => {
    const [revealed, setRevealed] = useState(false);

    return (
        <div className="fixed inset-0 bg-primary/80 dark:bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div
                className="bg-white dark:bg-night-deep rounded-2xl p-6 shadow-2xl text-center w-full max-w-sm relative animate-fade-in-up"
                onClick={e => e.stopPropagation()}
            >
                <button onClick={onClose} className="absolute top-3 right-3 text-ink-soft/60 dark:text-sand/40 hover:text-ink dark:hover:text-sand transition-colors">
                    <CloseIcon />
                </button>

                <div className="flex items-center justify-center gap-1.5 mb-3">
                    <span className="bg-sand dark:bg-primary-dark text-ink-soft dark:text-sand/80 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Nivel {levelId}</span>
                    <span className="flex gap-0.5">{[1, 2, 3].map(i => <StarIcon key={i} filled={i <= stars} />)}</span>
                </div>
                <p className="text-sm text-ink-soft dark:text-sand/60 mb-4">{levelName}</p>

                <button
                    onClick={() => setRevealed(r => !r)}
                    className="mx-auto w-40 h-40 rounded-2xl bg-gradient-to-b from-primary to-primary-dark flex flex-col items-center justify-center gap-2 shadow-[0_10px_24px_rgba(27,59,95,0.35)] relative overflow-hidden transition-transform active:scale-95"
                >
                    <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-beacon/20 rounded-full blur-xl pointer-events-none" />
                    <div className="w-20 h-20 rounded-full bg-beacon/20 flex items-center justify-center text-beacon relative z-10">
                        <PieceIcon kind={piece.kind} className="h-11 w-11" />
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-beacon font-bold relative z-10">{pieceKindLabel[piece.kind]}</span>
                </button>

                {!revealed ? (
                    <p className="text-xs text-ink-soft/70 dark:text-sand/40 mt-3 flex items-center justify-center gap-1">
                        <TapIcon /> Tocá la pieza para ver más
                    </p>
                ) : (
                    <div className="mt-4 animate-fade-in-up">
                        <h4 className="font-display font-bold text-lg text-primary dark:text-sand">{piece.name}</h4>
                        <p className="text-sm text-ink-soft dark:text-sand/60 mt-1">{piece.detail}</p>
                    </div>
                )}

                <button
                    onClick={onReplay}
                    className="mt-5 text-xs font-bold text-ink-soft dark:text-sand/50 hover:text-primary dark:hover:text-beacon underline transition-colors"
                >
                    Volver a jugar este nivel
                </button>
            </div>
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(12px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.25s ease-out forwards;
                }
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in {
                    animation: fade-in 0.2s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default PieceRevealModal;

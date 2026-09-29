import React from 'react';

interface GameOverDialogProps {
    onRestart: () => void;
    onNewGame: () => void;
    onWatchAd: () => void;
    saga?: { lighthouseName: string; pieceName: string } | null;
}

const GameOverDialog: React.FC<GameOverDialogProps> = ({ onRestart, onNewGame, onWatchAd, saga }) => {
    return (
        <div className="fixed inset-0 bg-primary/70 dark:bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-night-deep p-8 rounded-2xl shadow-2xl text-center w-full max-w-sm transform transition-all animate-fade-in-up">
                <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-3 ring-4 ring-coral/20">
                    <img src="/farero-avatar.png" alt="El Farero" className="w-full h-full object-cover" />
                </div>
                <h2 className="font-display text-3xl font-bold mb-2 text-coral">Espesa Niebla Costera</h2>
                <p className="text-ink-soft dark:text-sand/60 mb-4">"Te quedaste sin vidas, grumete... ¡pero la niebla no nos detendrá!"</p>

                {saga && (
                    <div className="mb-6 bg-coral-bg dark:bg-coral/10 border border-coral/30 rounded-lg p-3 text-sm text-left">
                        <span className="block text-[11px] font-bold uppercase text-coral tracking-wide">⚠ Pieza en riesgo</span>
                        <span className="font-display font-bold text-ink dark:text-sand">{saga.pieceName}</span>
                        <p className="text-ink-soft dark:text-sand/60 text-xs mt-0.5">Si abandonás, perderás el hallazgo del {saga.lighthouseName}.</p>
                    </div>
                )}

                <div className="flex flex-col gap-3">
                    <button
                        onClick={onWatchAd}
                        className="w-full bg-gradient-to-b from-beacon to-beacon-dark text-primary font-display font-bold py-3 rounded-lg shadow-[0_4px_0_#8a5c14] active:translate-y-0.5 active:shadow-none transition-all"
                    >
                        Ver Anuncio (+1 Vida)
                    </button>
                    <button
                        onClick={onRestart}
                        className="w-full bg-sand-dark dark:bg-primary-dark text-ink dark:text-sand font-display font-bold py-3 rounded-lg hover:opacity-90 transition-opacity"
                    >
                        Reiniciar Puzzle
                    </button>
                     <button
                        onClick={onNewGame}
                        className="w-full text-ink-soft dark:text-sand/60 font-bold py-2 hover:text-primary dark:hover:text-sand transition-colors"
                    >
                        Abandonar Partida
                    </button>
                </div>
            </div>
             <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default GameOverDialog;

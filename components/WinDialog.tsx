import React from 'react';

export interface SagaWinInfo {
    stars: 1 | 2 | 3;
    coins: number;
    pieceName: string;
    lighthouseName: string;
    isLighthouseComplete: boolean;
    hasNextLevel: boolean;
}

interface WinDialogProps {
    onNewGame: () => void;
    onNextGame: () => void;
    time: number;
    score: number;
    saga?: SagaWinInfo | null;
}

const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
};

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${filled ? 'text-beacon' : 'text-sand-dark dark:text-night-deep'}`} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.363 1.118l1.287 3.957c.3.922-.755 1.688-1.538 1.118L10.6 15.585a1 1 0 00-1.176 0l-3.366 2.447c-.783.57-1.838-.196-1.538-1.118l1.286-3.957a1 1 0 00-.363-1.118L2.075 9.392c-.782-.57-.38-1.81.588-1.81H6.83a1 1 0 00.95-.69l1.27-3.958z" />
    </svg>
);

const WinDialog: React.FC<WinDialogProps> = ({ onNewGame, onNextGame, time, score, saga }) => {
    return (
        <div className="fixed inset-0 bg-primary/70 dark:bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-night-deep p-8 rounded-2xl shadow-2xl text-center w-full max-w-sm transform transition-all animate-fade-in-up">
                <div className="text-6xl mb-4">{saga ? '🏮' : '🎉'}</div>
                <h2 className="font-display text-3xl font-bold mb-2 text-primary dark:text-beacon">
                    {saga ? '¡Faro Iluminado!' : '¡Felicitaciones!'}
                </h2>
                <p className="text-ink-soft dark:text-sand/60 mb-4">
                    {saga ? `Recuperaste "${saga.pieceName}" para el ${saga.lighthouseName}.` : 'Completaste el rompecabezas con éxito.'}
                </p>

                {saga && (
                    <div className="flex justify-center gap-1 mb-4">
                        {[1, 2, 3].map(i => <StarIcon key={i} filled={i <= saga.stars} />)}
                    </div>
                )}

                <div className="flex justify-around bg-sand dark:bg-primary-dark/40 p-4 rounded-lg mb-6">
                    <div>
                        <p className="text-sm text-ink-soft dark:text-sand/60">Tiempo</p>
                        <p className="text-2xl font-display font-bold text-ink dark:text-sand">{formatTime(time)}</p>
                    </div>
                    <div>
                        <p className="text-sm text-ink-soft dark:text-sand/60">{saga ? 'Conchas' : 'Puntaje'}</p>
                        <p className="text-2xl font-display font-bold text-ink dark:text-sand">{saga ? `🐚 ${saga.coins}` : score.toLocaleString()}</p>
                    </div>
                </div>

                {saga?.isLighthouseComplete && (
                    <div className="mb-6 bg-seafoam/15 border border-seafoam/30 rounded-lg p-3 text-sm text-seafoam-dark dark:text-seafoam font-bold">
                        ⚓ ¡{saga.lighthouseName} restaurado por completo!
                    </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={onNewGame}
                        className="w-full bg-sand-dark dark:bg-primary-dark text-ink dark:text-sand font-display font-bold py-3 rounded-lg hover:opacity-90 transition-opacity"
                    >
                        {saga ? 'Ver Camino' : 'Menú Principal'}
                    </button>
                    <button
                        onClick={onNextGame}
                        className="w-full bg-gradient-to-b from-beacon to-beacon-dark text-primary font-display font-bold py-3 rounded-lg shadow-[0_4px_0_#8a5c14] active:translate-y-0.5 active:shadow-none transition-all"
                    >
                        {saga ? (saga.hasNextLevel ? 'Siguiente Nivel' : 'Ver Camino') : 'Siguiente Puzzle'}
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

export default WinDialog;

import React from 'react';

interface GameOverDialogProps {
    onRestart: () => void;
    onNewGame: () => void;
    onWatchAd: () => void;
}

const GameOverDialog: React.FC<GameOverDialogProps> = ({ onRestart, onNewGame, onWatchAd }) => {
    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-slate-100 dark:bg-slate-800 p-8 rounded-2xl shadow-2xl text-center w-full max-w-sm mx-4 transform transition-all animate-fade-in-up">
                <div className="text-6xl mb-4">💔</div>
                <h2 className="text-3xl font-bold mb-2 text-red-500">Game Over</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-6">You've run out of lives. Better luck next time!</p>
                <div className="flex flex-col gap-3">
                    <button 
                        onClick={onWatchAd}
                        className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-500 transition-transform transform hover:scale-105"
                    >
                        Watch Ad (+1 Life)
                    </button>
                    <button 
                        onClick={onRestart}
                        className="w-full bg-slate-600 text-white font-bold py-3 rounded-lg hover:bg-slate-500 transition-transform transform hover:scale-105"
                    >
                        Restart Puzzle
                    </button>
                     <button 
                        onClick={onNewGame}
                        className="w-full bg-slate-500 text-white font-bold py-3 rounded-lg hover:bg-slate-400 transition-transform transform hover:scale-105"
                    >
                        New Game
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
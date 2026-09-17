import React from 'react';

interface WinDialogProps {
    onNewGame: () => void;
    onNextGame: () => void;
    time: number;
    score: number;
}

const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
};

const WinDialog: React.FC<WinDialogProps> = ({ onNewGame, onNextGame, time, score }) => {
    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-slate-100 dark:bg-slate-800 p-8 rounded-2xl shadow-2xl text-center w-full max-w-sm mx-4 transform transition-all animate-fade-in-up">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-3xl font-bold mb-2 text-indigo-600 dark:text-cyan-400">Congratulations!</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-6">You have successfully completed the puzzle.</p>
                <div className="flex justify-around bg-slate-200/50 dark:bg-slate-700/50 p-4 rounded-lg mb-6">
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Time</p>
                        <p className="text-2xl font-bold text-slate-800 dark:text-white">{formatTime(time)}</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Score</p>
                        <p className="text-2xl font-bold text-slate-800 dark:text-white">{score.toLocaleString()}</p>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                        onClick={onNewGame}
                        className="w-full bg-slate-600 text-white font-bold py-3 rounded-lg hover:bg-slate-500 transition-transform transform hover:scale-105"
                    >
                        Main Menu
                    </button>
                    <button 
                        onClick={onNextGame}
                        className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-500 transition-transform transform hover:scale-105"
                    >
                        Next Puzzle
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
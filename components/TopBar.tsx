import React from 'react';

interface TopBarProps {
    title: string;
    currentLevelId: number;
    coins: number;
    streakDays: number;
}

const BeaconIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3 6h-6l3-6zM9 8h6l2 12H7L9 8zm-1 4h8" />
    </svg>
);

const TopBar: React.FC<TopBarProps> = ({ title, currentLevelId, coins, streakDays }) => {
    return (
        <header className="fixed top-0 inset-x-0 z-40 bg-white/90 dark:bg-night-deep/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.06)]">
            <div className="h-16 px-4 flex items-center justify-between gap-2 max-w-lg mx-auto w-full">
                <div className="flex items-center gap-2 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-primary text-beacon flex items-center justify-center shrink-0">
                        <BeaconIcon />
                    </div>
                    <div className="flex flex-col leading-tight min-w-0">
                        <span className="text-[10px] uppercase tracking-wider text-ink-soft dark:text-sand/50 font-bold">Nivel {currentLevelId}</span>
                        <span className="font-display font-bold text-primary dark:text-sand text-sm truncate">{title}</span>
                    </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                    <span className="flex items-center gap-1 bg-sand dark:bg-primary-dark px-2 py-1 rounded-full text-beacon-dark dark:text-beacon font-bold text-xs">
                        🐚 {coins}
                    </span>
                    <span className="flex items-center gap-1 bg-sand dark:bg-primary-dark px-2 py-1 rounded-full text-seafoam-dark dark:text-seafoam font-bold text-xs">
                        🔥 {streakDays}
                    </span>
                    <img src="/farero-avatar.png" alt="El Farero" className="w-8 h-8 rounded-full object-cover ring-2 ring-beacon/60" />
                </div>
            </div>
        </header>
    );
};

export default TopBar;

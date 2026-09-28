import React from 'react';

export type TabId = 'camino' | 'jugar' | 'faros' | 'logros';

interface BottomNavProps {
    active: TabId;
    onChange: (tab: TabId) => void;
}

const MapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
);

const GridIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16v16H4V4zm0 5.33h16M4 14.67h16M9.33 4v16M14.67 4v16" />
    </svg>
);

const BeaconIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3 6h-6l3-6zM9 8h6l2 12H7L9 8zm-1 4h8" />
    </svg>
);

const TrophyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 22h16" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
);

const TABS: { id: TabId; label: string; icon: React.FC }[] = [
    { id: 'camino', label: 'Camino', icon: MapIcon },
    { id: 'jugar', label: 'Jugar', icon: GridIcon },
    { id: 'faros', label: 'Faros', icon: BeaconIcon },
    { id: 'logros', label: 'Logros', icon: TrophyIcon },
];

const BottomNav: React.FC<BottomNavProps> = ({ active, onChange }) => {
    return (
        <nav className="fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-night-deep/95 backdrop-blur-xl shadow-[0_-2px_12px_rgba(27,59,95,0.1)]">
            <div className="flex justify-around items-center h-[4.5rem] max-w-lg mx-auto px-2">
                {TABS.map(tab => {
                    const Icon = tab.icon;
                    const isActive = active === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => onChange(tab.id)}
                            className={`flex flex-col items-center justify-center gap-1 min-w-[56px] min-h-[44px] transition-all ${
                                isActive ? 'text-primary dark:text-beacon scale-105 font-bold' : 'text-ink-soft/70 dark:text-sand/50'
                            }`}
                        >
                            <Icon />
                            <span className="text-[11px] font-bold">{tab.label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

export default BottomNav;

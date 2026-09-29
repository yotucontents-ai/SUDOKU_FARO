import React from 'react';
import { PieceKind } from '../types';

interface PieceIconProps {
    kind: PieceKind;
    className?: string;
}

const StructureGlyph = () => (
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 21V10.5L12 3l3 7.5V21M9 21h6M9 21H6m3 0v-4.5h6V21m3 0h-3M9 14h6M10 10.5h4" />
);

const OpticsGlyph = () => (
    <>
        <circle cx="12" cy="12" r="4.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6" />
    </>
);

const SignalGlyph = () => (
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 8a6 6 0 018 8M5 5a10.5 10.5 0 0114 14M12 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
);

const LegacyGlyph = () => (
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 3h8a1 1 0 011 1v16l-5-3-5 3V4a1 1 0 011-1z" />
);

const GLYPHS: Record<PieceKind, React.FC> = {
    structure: StructureGlyph,
    optics: OpticsGlyph,
    signal: SignalGlyph,
    legacy: LegacyGlyph,
};

export const pieceKindLabel: Record<PieceKind, string> = {
    structure: 'Estructura',
    optics: 'Óptica',
    signal: 'Señal',
    legacy: 'Legado',
};

const PieceIcon: React.FC<PieceIconProps> = ({ kind, className = 'h-6 w-6' }) => {
    const Glyph = GLYPHS[kind];
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
            <Glyph />
        </svg>
    );
};

export default PieceIcon;

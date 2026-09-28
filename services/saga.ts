import { Difficulty, GameMode, Lighthouse, SagaLevel } from '../types';

export const LIGHTHOUSES: Lighthouse[] = [
    {
        id: 'finisterre',
        name: 'Faro de Finisterre',
        location: 'Galicia, España',
        year: '1853',
        description: 'Vigila el "Fin del Mundo" romano, en el cabo más occidental de la Costa da Morte.',
        quote: '"Donde termina la tierra, empieza la luz que guía a los navegantes de vuelta a casa."',
        pieces: [
            { id: 'finisterre_base', name: 'Cimientos de Granito', detail: 'Tallados en la roca del acantilado.' },
            { id: 'finisterre_lente', name: 'Lente de Fresnel', detail: 'Óptica giratoria de aceite, siglo XIX.' },
            { id: 'finisterre_farol', name: 'Farol de Guardia', detail: 'La última luz antes del océano abierto.' },
        ],
    },
    {
        id: 'hercules',
        name: 'Torre de Hércules',
        location: 'A Coruña, España',
        year: 'Siglo I d.C.',
        description: 'El faro romano en funcionamiento más antiguo del mundo. Patrimonio de la Humanidad UNESCO.',
        quote: '"Casi dos mil años de luz ininterrumpida sobre el Atlántico."',
        pieces: [
            { id: 'hercules_canteria', name: 'Cantería Romana', detail: 'Estructura base del siglo I d.C.' },
            { id: 'hercules_mecanismo', name: 'Maquinaria de Rotación', detail: 'Pesas de bronce y escape de precisión.' },
            { id: 'hercules_cupula', name: 'Cúpula Acristalada', detail: 'La linterna que corona la torre.' },
        ],
    },
    {
        id: 'bell_rock',
        name: 'Faro de Bell Rock',
        location: 'Mar del Norte, Escocia',
        year: '1810',
        description: 'Construido sobre un arrecife sumergido; el faro marino más antiguo que sigue en pie.',
        quote: '"Una torre de piedra plantada donde el mar solo permite trabajar unas horas al día."',
        pieces: [
            { id: 'bellrock_arrecife', name: 'Anclaje al Arrecife', detail: 'Cimentado en roca bajo la marea.' },
            { id: 'bellrock_sirena', name: 'Sirena de Niebla', detail: 'Advierte a los barcos en días grises.' },
            { id: 'bellrock_baliza', name: 'Baliza de Guardia', detail: 'Vigía permanente del banco de arena.' },
        ],
    },
    {
        id: 'hatteras',
        name: 'Cabo Hatteras',
        location: 'Carolina del Norte, EE. UU.',
        year: '1870',
        description: 'El gigante de rayas blancas y negras, el faro de ladrillo más alto de Norteamérica.',
        quote: '"El guardián del Cementerio del Atlántico, donde chocan dos corrientes marinas."',
        pieces: [
            { id: 'hatteras_ladrillo', name: 'Espiral de Ladrillo', detail: 'Más de un millón de ladrillos apilados.' },
            { id: 'hatteras_lente', name: 'Lente de Primer Orden', detail: 'La óptica más potente de la costa.' },
            { id: 'hatteras_traslado', name: 'Rieles de Traslado', detail: 'El faro que se movió 880 metros tierra adentro.' },
        ],
    },
];

const level = (
    id: number,
    name: string,
    difficulty: Difficulty,
    lighthouseId: string,
    pieceIndex: number,
    gameMode: GameMode = GameMode.Classic,
): SagaLevel => {
    const lighthouse = LIGHTHOUSES.find(l => l.id === lighthouseId)!;
    return {
        id,
        name,
        difficulty,
        gameMode,
        lighthouseId,
        pieceId: lighthouse.pieces[pieceIndex].id,
        coinReward: difficulty === Difficulty.Easy ? 30 : difficulty === Difficulty.Medium ? 50 : 80,
    };
};

export const SAGA_LEVELS: SagaLevel[] = [
    level(1, 'Playa Rompeolas', Difficulty.Easy, 'finisterre', 0),
    level(2, 'Cala Rocosa', Difficulty.Easy, 'finisterre', 1),
    level(3, 'Acantilado del Fin del Mundo', Difficulty.Medium, 'finisterre', 2),

    level(4, 'Dunas Vivas', Difficulty.Easy, 'hercules', 0),
    level(5, 'Acantilado de las Gaviotas', Difficulty.Medium, 'hercules', 1),
    level(6, 'Torre Romana', Difficulty.Difficult, 'hercules', 2),

    level(7, 'Bajo Arrecife', Difficulty.Medium, 'bell_rock', 0),
    level(8, 'Niebla del Norte', Difficulty.Medium, 'bell_rock', 1),
    level(9, 'Tormenta de Bell Rock', Difficulty.Difficult, 'bell_rock', 2),

    level(10, 'Corriente del Golfo', Difficulty.Medium, 'hatteras', 0),
    level(11, 'Cementerio del Atlántico', Difficulty.Difficult, 'hatteras', 1),
    level(12, 'El Gran Traslado', Difficulty.Difficult, 'hatteras', 2, GameMode.SudokuX),
];

export const getLevelById = (id: number): SagaLevel | undefined =>
    SAGA_LEVELS.find(l => l.id === id);

export const getLighthouseById = (id: string): Lighthouse | undefined =>
    LIGHTHOUSES.find(l => l.id === id);

export const getLevelsForLighthouse = (lighthouseId: string): SagaLevel[] =>
    SAGA_LEVELS.filter(l => l.lighthouseId === lighthouseId);

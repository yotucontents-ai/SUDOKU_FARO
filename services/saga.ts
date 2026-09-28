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
            { id: 'finisterre_km0', name: 'Marca Kilómetro 0', detail: 'Donde termina el Camino de Santiago.' },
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
            { id: 'hercules_inscripcion', name: 'Inscripción Votiva', detail: 'Dedicada a Marte por su arquitecto romano.' },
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
            { id: 'bellrock_reloj', name: 'Reloj de Mareas', detail: 'Calcula las horas seguras para desembarcar.' },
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
            { id: 'hatteras_guardacostas', name: 'Puesto de Guardacostas', detail: 'Base de rescate en mar abierto.' },
        ],
    },
    {
        id: 'eddystone',
        name: 'Faro de Eddystone',
        location: 'Plymouth, Inglaterra',
        year: '1882',
        description: 'Sobre un arrecife letal frente a Plymouth; su cuarta reconstrucción resiste gracias a bloques de granito entrelazados.',
        quote: '"Cuatro veces cayó, cuatro veces se levantó sobre las mismas rocas que se cobraron tantos barcos."',
        pieces: [
            { id: 'eddystone_dovela', name: 'Dovelas de Granito', detail: 'Bloques entrelazados a prueba de tormentas.' },
            { id: 'eddystone_cimborrio', name: 'Cimborrio Reforzado', detail: 'Resiste el impacto directo de las olas.' },
            { id: 'eddystone_senal', name: 'Señal de Niebla', detail: 'Advierte en las noches más cerradas del canal.' },
            { id: 'eddystone_placa', name: 'Placa Conmemorativa', detail: 'Recuerda a los tres faros anteriores.' },
        ],
    },
    {
        id: 'fastnet',
        name: 'Roca de Fastnet',
        location: 'Cork, Irlanda',
        year: '1904',
        description: 'Conocida como "La Lágrima de Irlanda", fue la última vista de tierra para miles de emigrantes rumbo a América.',
        quote: '"El último adiós a Irlanda, grabado en piedra sobre el Atlántico."',
        pieces: [
            { id: 'fastnet_torre', name: 'Torre de Cornualles', detail: 'Granito tallado a mano, bloque por bloque.' },
            { id: 'fastnet_lente', name: 'Lente Giratoria', detail: 'Gira sin descanso sobre el peñón solitario.' },
            { id: 'fastnet_muelle', name: 'Muelle de Desembarco', detail: 'El único punto de acceso en calma.' },
            { id: 'fastnet_memorial', name: 'Memorial del Emigrante', detail: 'Honra a quienes vieron Irlanda por última vez aquí.' },
        ],
    },
    {
        id: 'longstone',
        name: 'Faro de Longstone',
        location: 'Islas Farne, Inglaterra',
        year: '1826',
        description: 'Escenario del rescate heroico de Grace Darling, quien remó entre la tormenta para salvar náufragos en 1838.',
        quote: '"Una joven, un bote de remos, y el coraje de enfrentar la tormenta."',
        pieces: [
            { id: 'longstone_bote', name: 'Bote de Grace Darling', detail: 'El remo que desafió la tormenta de 1838.' },
            { id: 'longstone_torre', name: 'Torre de Piedra Roja', detail: 'Visible a kilómetros sobre las Islas Farne.' },
            { id: 'longstone_diario', name: 'Diario del Farero', detail: 'Relatos de naufragios y rescates.' },
            { id: 'longstone_medalla', name: 'Medalla al Valor', detail: 'Otorgada a Grace por su heroísmo.' },
        ],
    },
    {
        id: 'pharos',
        name: 'Faro de Alejandría',
        location: 'Alejandría, Egipto',
        year: '~280 a.C.',
        description: 'Una de las Siete Maravillas del Mundo Antiguo; guió barcos durante más de mil años antes de caer por terremotos.',
        quote: '"La primera gran luz de la humanidad, encendida para guiar a todo un mundo."',
        pieces: [
            { id: 'pharos_base', name: 'Base Cuadrada', detail: 'Los cimientos de la primera maravilla náutica.' },
            { id: 'pharos_espejo', name: 'Espejo de Bronce', detail: 'Reflejaba el sol de día y el fuego de noche.' },
            { id: 'pharos_estatua', name: 'Estatua de Poseidón', detail: 'Coronaba la cúspide de la torre.' },
            { id: 'pharos_llama', name: 'Llama Eterna', detail: 'El fuego que ardió durante siglos sin apagarse.' },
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
    level(4, 'La Vieira de Piedra', Difficulty.Difficult, 'finisterre', 3),

    level(5, 'Dunas Vivas', Difficulty.Easy, 'hercules', 0),
    level(6, 'Acantilado de las Gaviotas', Difficulty.Medium, 'hercules', 1),
    level(7, 'Torre Romana', Difficulty.Medium, 'hercules', 2),
    level(8, 'Faro Eterno', Difficulty.Difficult, 'hercules', 3),

    level(9, 'Bajo Arrecife', Difficulty.Easy, 'bell_rock', 0),
    level(10, 'Niebla del Norte', Difficulty.Medium, 'bell_rock', 1),
    level(11, 'Tormenta de Bell Rock', Difficulty.Medium, 'bell_rock', 2),
    level(12, 'Guardia Perpetua', Difficulty.Difficult, 'bell_rock', 3),

    level(13, 'Corriente del Golfo', Difficulty.Easy, 'hatteras', 0),
    level(14, 'Cementerio del Atlántico', Difficulty.Medium, 'hatteras', 1),
    level(15, 'El Gran Traslado', Difficulty.Medium, 'hatteras', 2),
    level(16, 'Rescate en Alta Mar', Difficulty.Difficult, 'hatteras', 3),

    level(17, 'Rocas Negras', Difficulty.Easy, 'eddystone', 0),
    level(18, 'Marejada de Invierno', Difficulty.Medium, 'eddystone', 1),
    level(19, 'Torre Entrelazada', Difficulty.Medium, 'eddystone', 2),
    level(20, 'Fortaleza de Granito', Difficulty.Difficult, 'eddystone', 3),

    level(21, 'Última Vista', Difficulty.Easy, 'fastnet', 0),
    level(22, 'Corriente Atlántica', Difficulty.Medium, 'fastnet', 1),
    level(23, 'Peñón Solitario', Difficulty.Medium, 'fastnet', 2),
    level(24, 'La Lágrima de Irlanda', Difficulty.Difficult, 'fastnet', 3),

    level(25, 'Islas Farne', Difficulty.Easy, 'longstone', 0),
    level(26, 'Tormenta de 1838', Difficulty.Medium, 'longstone', 1),
    level(27, 'El Rescate de Grace', Difficulty.Medium, 'longstone', 2),
    level(28, 'Faro de los Héroes', Difficulty.Difficult, 'longstone', 3),

    level(29, 'Puerto de Alejandría', Difficulty.Medium, 'pharos', 0),
    level(30, 'Biblioteca Perdida', Difficulty.Medium, 'pharos', 1),
    level(31, 'Espejo de Bronce', Difficulty.Difficult, 'pharos', 2),
    level(32, 'La Última Maravilla', Difficulty.Difficult, 'pharos', 3, GameMode.SudokuX),
];

export const getLevelById = (id: number): SagaLevel | undefined =>
    SAGA_LEVELS.find(l => l.id === id);

export const getLighthouseById = (id: string): Lighthouse | undefined =>
    LIGHTHOUSES.find(l => l.id === id);

export const getLevelsForLighthouse = (lighthouseId: string): SagaLevel[] =>
    SAGA_LEVELS.filter(l => l.lighthouseId === lighthouseId);

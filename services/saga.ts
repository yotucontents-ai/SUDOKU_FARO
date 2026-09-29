import { Difficulty, GameMode, Lighthouse, SagaLevel } from '../types';

export const LIGHTHOUSES: Lighthouse[] = [
    {
        id: 'finisterre',
        name: 'Faro de Finisterre',
        location: 'Galicia, España',
        year: '1853',
        description: 'Vigila el "Fin del Mundo" romano, en el cabo más occidental de la Costa da Morte. Durante siglos se creyó que aquí terminaba la tierra conocida, y hoy es la meta final de miles de peregrinos que continúan el Camino de Santiago más allá de la ciudad.',
        quote: '"Donde termina la tierra, empieza la luz que guía a los navegantes de vuelta a casa."',
        pieces: [
            { id: 'finisterre_base', name: 'Cimientos de Granito', detail: 'Tallados en la roca del acantilado.', kind: 'structure' },
            { id: 'finisterre_lente', name: 'Lente de Fresnel', detail: 'Óptica giratoria de aceite, siglo XIX.', kind: 'optics' },
            { id: 'finisterre_farol', name: 'Farol de Guardia', detail: 'La última luz antes del océano abierto.', kind: 'signal' },
            { id: 'finisterre_km0', name: 'Marca Kilómetro 0', detail: 'Donde termina el Camino de Santiago.', kind: 'legacy' },
        ],
    },
    {
        id: 'hercules',
        name: 'Torre de Hércules',
        location: 'A Coruña, España',
        year: 'Siglo I d.C.',
        description: 'El faro romano en funcionamiento más antiguo del mundo, construido bajo el mandato de Trajano. Patrimonio de la Humanidad UNESCO desde 2009, su núcleo original sigue en pie casi dos mil años después, envuelto por la reconstrucción neoclásica del siglo XVIII.',
        quote: '"Casi dos mil años de luz ininterrumpida sobre el Atlántico."',
        pieces: [
            { id: 'hercules_canteria', name: 'Cantería Romana', detail: 'Estructura base del siglo I d.C.', kind: 'structure' },
            { id: 'hercules_mecanismo', name: 'Maquinaria de Rotación', detail: 'Pesas de bronce y escape de precisión.', kind: 'optics' },
            { id: 'hercules_cupula', name: 'Cúpula Acristalada', detail: 'La linterna que corona la torre.', kind: 'signal' },
            { id: 'hercules_inscripcion', name: 'Inscripción Votiva', detail: 'Dedicada a Marte por su arquitecto romano.', kind: 'legacy' },
        ],
    },
    {
        id: 'cabo_vilan',
        name: 'Faro de Cabo Vilán',
        location: 'Camariñas, Galicia',
        year: '1896',
        description: 'El primer faro de España con luz eléctrica, plantado en pleno corazón de la Costa da Morte. Sustituyó a una torre más antigua tras décadas de naufragios en estos bajíos, y hoy sigue siendo uno de los puntos más vigilados del litoral gallego.',
        quote: '"En la Costa da Morte, donde el mar se ha cobrado más barcos que en ningún otro lugar de España."',
        pieces: [
            { id: 'vilan_torre', name: 'Torre de Piedra', detail: 'La primera con luz eléctrica en España (1896).', kind: 'structure' },
            { id: 'vilan_sirena', name: 'Sirena de Niebla', detail: 'Advierte en la Costa da Morte.', kind: 'signal' },
            { id: 'vilan_naufragios', name: 'Placa de Naufragios', detail: 'Recuerda a los barcos perdidos en estas aguas.', kind: 'legacy' },
            { id: 'vilan_optica', name: 'Óptica Eléctrica', detail: 'La tecnología que cambió la navegación gallega.', kind: 'optics' },
        ],
    },
    {
        id: 'punta_nariga',
        name: 'Faro de Punta Nariga',
        location: 'Malpica, Galicia',
        year: '2003',
        description: 'Una escultura de granito con forma de proa de barco, obra del arquitecto César Portela. Es uno de los faros más jóvenes y singulares de España, plantado sobre las rocas de la Costa da Morte como una vanguardia arquitectónica frente al océano.',
        quote: '"Una proa de granito clavada en el océano, guiando desde la Costa da Morte con líneas de otro tiempo."',
        pieces: [
            { id: 'nariga_proa', name: 'Proa de Granito', detail: 'La escultura que corta el viento atlántico.', kind: 'structure' },
            { id: 'nariga_optica', name: 'Óptica Giratoria', detail: 'Tecnología de última generación.', kind: 'optics' },
            { id: 'nariga_mirador', name: 'Mirador de Piedra', detail: 'Vistas a toda la Costa da Morte.', kind: 'signal' },
            { id: 'nariga_placa', name: 'Placa del Arquitecto', detail: 'Firmada por César Portela.', kind: 'legacy' },
        ],
    },
    {
        id: 'cies',
        name: 'Faro das Illas Cíes',
        location: 'Vigo, Galicia',
        year: '1853',
        description: 'Vigía del Parque Nacional Illas Atlánticas, a la entrada de la ría de Vigo. Corona un archipiélago virgen famoso por sus aguas turquesas y la playa de Rodas, declarada por algunos medios como una de las mejores playas del mundo.',
        quote: '"Las playas más bellas del Atlántico, vigiladas desde este archipiélago virgen."',
        pieces: [
            { id: 'cies_faro', name: 'Torre Blanca', detail: 'Vigía del Parque Nacional Illas Atlánticas.', kind: 'structure' },
            { id: 'cies_duna', name: 'Duna de Rodas', detail: 'La arena que separa el mar de la laguna.', kind: 'signal' },
            { id: 'cies_gaviota', name: 'Colonia de Gaviotas', detail: 'Miles de aves anidan en el archipiélago.', kind: 'legacy' },
            { id: 'cies_optica', name: 'Óptica del Parque Nacional', detail: 'Guía la entrada a la ría de Vigo.', kind: 'optics' },
        ],
    },
    {
        id: 'cabo_ortegal',
        name: 'Faro de Cabo Ortegal',
        location: 'Cariño, Galicia',
        year: '1982',
        description: 'Se alza junto a los acantilados de Herbeira, entre los más altos de la España peninsular, donde el Cantábrico golpea la costa gallega sin descanso. Marca el punto donde el Atlántico y el Cantábrico se encuentran en un mar casi siempre embravecido.',
        quote: '"Bajo los acantilados más altos de la España peninsular, donde el Cantábrico golpea sin descanso."',
        pieces: [
            { id: 'ortegal_acantilado', name: 'Roca del Acantilado', detail: 'Bajo los farallones más altos de España.', kind: 'structure' },
            { id: 'ortegal_viento', name: 'Veleta de Cobre', detail: 'Mide los vientos huracanados del Cantábrico.', kind: 'signal' },
            { id: 'ortegal_optica', name: 'Linterna de Ortegal', detail: 'La última luz antes del Cantábrico abierto.', kind: 'optics' },
            { id: 'ortegal_cabra', name: 'Talla de Cabra Montesa', detail: 'Símbolo de la fauna de los acantilados.', kind: 'legacy' },
        ],
    },
    {
        id: 'illa_pancha',
        name: 'Faro de Illa Pancha',
        location: 'Ribadeo, Galicia',
        year: '1857',
        description: 'El faro más oriental de Galicia, plantado en un islote a la boca de la ría do Eo, justo en la frontera natural con Asturias. Un pequeño puente de madera conecta el islote con tierra firme, y su luz marca la entrada al puerto de Ribadeo.',
        quote: '"En la boca de la ría do Eo, frontera entre Galicia y Asturias."',
        pieces: [
            { id: 'pancha_puente', name: 'Pasarela a la Isla', detail: 'Conecta Ribadeo con el islote del faro.', kind: 'structure' },
            { id: 'pancha_ria', name: 'Vista de la Ría do Eo', detail: 'Frontera natural con Asturias.', kind: 'signal' },
            { id: 'pancha_optica', name: 'Óptica de Ribadeo', detail: 'Guía la entrada al puerto.', kind: 'optics' },
            { id: 'pancha_leyenda', name: 'Leyenda del Farero', detail: 'Historias contadas de generación en generación.', kind: 'legacy' },
        ],
    },
    {
        id: 'chipiona',
        name: 'Faro de Chipiona',
        location: 'Cádiz, Andalucía',
        year: '1867',
        description: 'Con sus 69 metros, es el faro más alto de España y uno de los de mampostería más altos del mundo. Corona el final de nuestro camino: desde la Costa da Morte gallega hasta el sur de Andalucía, la luz de Chipiona cierra la vuelta a todo el litoral español.',
        quote: '"El gigante de piedra que corona el sur de España, el faro más alto del país."',
        pieces: [
            { id: 'chipiona_torre', name: 'La Torre Más Alta', detail: 'Con 69 metros, el faro más alto de España.', kind: 'structure' },
            { id: 'chipiona_optica', name: 'Óptica Centenaria', detail: 'Funciona desde 1867 sin descanso.', kind: 'optics' },
            { id: 'chipiona_playa', name: 'Vista a la Playa de Regla', detail: 'El horizonte infinito del Atlántico.', kind: 'signal' },
            { id: 'chipiona_corona', name: 'Corona del Faro', detail: 'La pieza final de toda la colección de faros.', kind: 'legacy' },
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

    level(9, 'Costa da Morte', Difficulty.Easy, 'cabo_vilan', 0),
    level(10, 'Bajíos Peligrosos', Difficulty.Medium, 'cabo_vilan', 1),
    level(11, 'Luz Eléctrica', Difficulty.Medium, 'cabo_vilan', 2),
    level(12, 'El Cementerio de Barcos', Difficulty.Difficult, 'cabo_vilan', 3),

    level(13, 'Roca Labrada', Difficulty.Easy, 'punta_nariga', 0),
    level(14, 'Viento de Poniente', Difficulty.Medium, 'punta_nariga', 1),
    level(15, 'Arquitectura Atlántica', Difficulty.Medium, 'punta_nariga', 2),
    level(16, 'Proa al Fin del Mundo', Difficulty.Difficult, 'punta_nariga', 3),

    level(17, 'Playa de Rodas', Difficulty.Easy, 'cies', 0),
    level(18, 'Aguas Turquesa', Difficulty.Medium, 'cies', 1),
    level(19, 'Parque Nacional', Difficulty.Medium, 'cies', 2),
    level(20, 'Archipiélago Salvaje', Difficulty.Difficult, 'cies', 3),

    level(21, 'Cantiles del Norte', Difficulty.Easy, 'cabo_ortegal', 0),
    level(22, 'Vientos Huracanados', Difficulty.Medium, 'cabo_ortegal', 1),
    level(23, 'Acantilados de Herbeira', Difficulty.Medium, 'cabo_ortegal', 2),
    level(24, 'El Punto Más Alto', Difficulty.Difficult, 'cabo_ortegal', 3),

    level(25, 'Ría do Eo', Difficulty.Easy, 'illa_pancha', 0),
    level(26, 'Frontera de Mareas', Difficulty.Medium, 'illa_pancha', 1),
    level(27, 'Puente de Madera', Difficulty.Medium, 'illa_pancha', 2),
    level(28, 'Guardia de Ribadeo', Difficulty.Difficult, 'illa_pancha', 3),

    level(29, 'Playa de Regla', Difficulty.Medium, 'chipiona', 0),
    level(30, 'Torre Centenaria', Difficulty.Medium, 'chipiona', 1),
    level(31, 'El Gigante de Piedra', Difficulty.Difficult, 'chipiona', 2),
    level(32, 'El Faro Más Alto de España', Difficulty.Difficult, 'chipiona', 3, GameMode.SudokuX),
];

export const getLevelById = (id: number): SagaLevel | undefined =>
    SAGA_LEVELS.find(l => l.id === id);

export const getLighthouseById = (id: string): Lighthouse | undefined =>
    LIGHTHOUSES.find(l => l.id === id);

export const getLevelsForLighthouse = (lighthouseId: string): SagaLevel[] =>
    SAGA_LEVELS.filter(l => l.lighthouseId === lighthouseId);

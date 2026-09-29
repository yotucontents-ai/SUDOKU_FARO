
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Capacitor } from '@capacitor/core';
import { Board as BoardType, Cell as CellType, Difficulty, GameMode, GameStats, HighScores, ScoreEntry, PlayerProgress, SagaLevel } from './types';
import { generatePuzzle, checkSolution } from './services/sudoku';
import * as storage from './services/storage';
import { getLevelById, getLighthouseById } from './services/saga';
import { initializeAdMob, showBanner, showRewardedAd } from './services/admob';
import BoardComponent from './components/Board';
import Controls from './components/Controls';
import Header from './components/Header';
import NewGameDialog from './components/NewGameDialog';
import WinDialog, { SagaWinInfo } from './components/WinDialog';
import GameOverDialog from './components/GameOverDialog';
import BottomNav, { TabId } from './components/BottomNav';
import TopBar from './components/TopBar';
import SagaMapScreen from './components/SagaMapScreen';
import LighthousesScreen from './components/LighthousesScreen';
import MedalsScreen from './components/MedalsScreen';

const TAB_TITLES: Record<TabId, string> = {
    camino: 'Camino',
    jugar: 'Jugar',
    faros: 'Faros',
    logros: 'Logros',
};

const createBoardFromRaw = (rawBoard: BoardType): CellType[][] => {
    const board: CellType[][] = rawBoard.map((row, rIdx) =>
        row.map((val, cIdx) => ({
            value: val,
            isGiven: val !== 0,
            notes: [],
            row: rIdx,
            col: cIdx,
        }))
    );
    return board;
};

const starsForResult = (hintsUsed: number, lives: number): 1 | 2 | 3 => {
    if (hintsUsed === 0 && lives === 2) return 3;
    if (lives >= 1) return 2;
    return 1;
};

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState<TabId>('camino');
    const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
    const [gameMode, setGameMode] = useState<GameMode | null>(null);
    const [activeLevel, setActiveLevel] = useState<SagaLevel | null>(null);
    const [sagaWinInfo, setSagaWinInfo] = useState<SagaWinInfo | null>(null);
    const [initialBoard, setInitialBoard] = useState<BoardType | null>(null);
    const [solution, setSolution] = useState<BoardType | null>(null);
    const [userBoard, setUserBoard] = useState<CellType[][] | null>(null);
    const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
    const [hintsUsed, setHintsUsed] = useState(0);
    const [isNotesMode, setIsNotesMode] = useState(false);
    const [history, setHistory] = useState<CellType[][][]>([]);
    const [isHintActive, setIsHintActive] = useState(false);
    const [isShowingAd, setIsShowingAd] = useState(false);

    const [gameState, setGameState] = useState<'idle' | 'playing' | 'won' | 'gameOver'>('idle');
    const [timer, setTimer] = useState(0);
    const [score, setScore] = useState(0);
    const [lives, setLives] = useState(2);
    const [theme, setTheme] = useState<'light' | 'dark'>(() => (localStorage.getItem('sudoku_theme') as 'light' | 'dark') || 'light');

    const [stats, setStats] = useState<GameStats>(storage.loadStats());
    const [highScores, setHighScores] = useState<HighScores>(storage.loadHighScores());
    const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>(storage.loadUnlockedAchievementIds());
    const [progress, setProgress] = useState<PlayerProgress>(storage.loadProgress());

    const timerIntervalRef = useRef<number | null>(null);

    // Initialize Ads
    useEffect(() => {
        const initAds = async () => {
            await initializeAdMob();
            await showBanner();
        };
        initAds();
    }, []);

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'light') {
            root.classList.remove('dark');
        } else {
            root.classList.add('dark');
        }
        localStorage.setItem('sudoku_theme', theme);
    }, [theme]);

    useEffect(() => {
        if (gameState === 'playing') {
            timerIntervalRef.current = window.setInterval(() => {
                setTimer(prev => prev + 1);
            }, 1000);
        } else {
            if (timerIntervalRef.current) {
                clearInterval(timerIntervalRef.current);
                timerIntervalRef.current = null;
            }
        }
        return () => {
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
        };
    }, [gameState]);

    const startNewGame = useCallback((level: Difficulty, mode: GameMode) => {
        setGameMode(mode);
        const { puzzle, solution: solvedPuzzle } = generatePuzzle(mode, level);
        setDifficulty(level);
        setInitialBoard(puzzle);
        setSolution(solvedPuzzle);
        const newBoard = createBoardFromRaw(puzzle);
        setUserBoard(newBoard);
        setHistory([newBoard]);
        setHintsUsed(0);
        setSelectedCell(null);
        setIsNotesMode(false);
        setTimer(0);
        setScore(0);
        setLives(2);
        setSagaWinInfo(null);
        setGameState('playing');
        setIsHintActive(false);
    }, []);

    const handleStartFreePlay = useCallback((level: Difficulty, mode: GameMode) => {
        setActiveLevel(null);
        startNewGame(level, mode);
    }, [startNewGame]);

    const handlePlayLevel = useCallback((level: SagaLevel) => {
        setActiveLevel(level);
        startNewGame(level.difficulty, level.gameMode);
    }, [startNewGame]);

    const handleNextGame = () => {
        if (activeLevel) {
            const next = getLevelById(activeLevel.id + 1);
            if (next && progress.currentLevelId > activeLevel.id) {
                handlePlayLevel(next);
                return;
            }
            setActiveTab('camino');
            setGameState('idle');
            return;
        }
        if (difficulty && gameMode) {
            startNewGame(difficulty, gameMode);
        }
    };

    const updateBoard = (newBoard: CellType[][]) => {
        setHistory(prev => [...prev, newBoard]);
        setUserBoard(newBoard);
    };

    const handleCellClick = (row: number, col: number) => {
        if (isHintActive && userBoard && !userBoard[row][col].isGiven && userBoard[row][col].value === 0) {
            useHint(row, col);
            return;
        }
        setSelectedCell({ row, col });
    };

    const handleNumberInput = (num: number) => {
        if (!selectedCell || !userBoard || !solution) return;
        const { row, col } = selectedCell;
        if (userBoard[row][col].isGiven) return;

        const newBoard = JSON.parse(JSON.stringify(userBoard));
        const cell = newBoard[row][col];

        if (isNotesMode) {
            const noteIndex = cell.notes.indexOf(num);
            if (noteIndex > -1) {
                cell.notes.splice(noteIndex, 1);
            } else {
                cell.notes.push(num);
            }
            cell.value = 0;
        } else {
            cell.value = num;
            cell.notes = [];
            const isIncorrect = cell.value !== solution[row][col];
            if (isIncorrect) {
                const newLives = lives - 1;
                setLives(newLives);
                if (newLives <= 0) {
                    setGameState('gameOver');
                    const newStats = {...stats, winStreak: 0};
                    setStats(newStats);
                    storage.saveStats(newStats);
                }
            }
        }

        updateBoard(newBoard);

        const isBoardFull = newBoard.every(row => row.every(cell => cell.value !== 0));
        if (isBoardFull) {
            checkBoardCompletion(newBoard);
        }
    };

    const handleErase = () => {
        if (!selectedCell || !userBoard) return;
        const { row, col } = selectedCell;
        if (userBoard[row][col].isGiven) return;

        const newBoard = JSON.parse(JSON.stringify(userBoard));
        newBoard[row][col].value = 0;
        newBoard[row][col].notes = [];
        updateBoard(newBoard);
    };

    const handleUndo = () => {
        if (history.length <= 1) return;
        const newHistory = [...history];
        newHistory.pop();
        setUserBoard(newHistory[newHistory.length - 1]);
        setHistory(newHistory);
    };

    const handleReset = useCallback(() => {
        if (!initialBoard) return;
        const resetBoard = createBoardFromRaw(initialBoard);
        setUserBoard(resetBoard);
        setHistory([resetBoard]);
        setSelectedCell(null);
        setIsNotesMode(false);
        setGameState('playing');
    }, [initialBoard]);

    const handleRestartFromGameOver = useCallback(() => {
        if (!initialBoard) return;
        const resetBoard = createBoardFromRaw(initialBoard);
        setUserBoard(resetBoard);
        setHistory([resetBoard]);
        setSelectedCell(null);
        setIsNotesMode(false);
        setTimer(0);
        setLives(2);
        setGameState('playing');
    }, [initialBoard]);

    const useHint = (row: number, col: number) => {
        if (solution && userBoard) {
            const newBoard = JSON.parse(JSON.stringify(userBoard));
            newBoard[row][col].value = solution[row][col];
            newBoard[row][col].notes = [];
            updateBoard(newBoard);

            const isBoardFull = newBoard.every((r: CellType[]) => r.every(cell => cell.value !== 0));
            if (isBoardFull) {
                checkBoardCompletion(newBoard);
            }
        }
        setIsHintActive(false);
    };

    const handleGetHintWithAd = () => {
        if (isShowingAd || isHintActive) return;
        setIsShowingAd(true);

        showRewardedAd(() => {
            // On Reward
            setHintsUsed(prev => prev + 1);
            setIsHintActive(true);
        }, () => {
            // On Closed
            setIsShowingAd(false);
        });
    };

    const checkBoardCompletion = (board: CellType[][]) => {
        if (!solution || !gameMode || !difficulty) return;

        const userSolution: BoardType = board.map(row => row.map(cell => cell.value));
        if (checkSolution(userSolution, solution, gameMode)) {
            setGameState('won');

            const difficultyMultiplier = difficulty === Difficulty.Easy ? 1 : difficulty === Difficulty.Medium ? 1.5 : 2;
            const baseScore = 5000 * difficultyMultiplier;
            const timePenalty = timer * 5;
            const hintPenalty = hintsUsed * 500;
            const finalScore = Math.max(0, Math.floor(baseScore - timePenalty - hintPenalty));
            setScore(finalScore);

            const newStats = {...stats};
            newStats.gamesWon += 1;
            newStats.winStreak += 1;
            if (gameMode === GameMode.Classic) {
                if (difficulty === Difficulty.Easy) {
                    newStats.classicEasyWins += 1;
                    newStats.classicEasyTotalTime += timer;
                }
                if (difficulty === Difficulty.Medium) {
                    newStats.classicMediumWins += 1;
                    newStats.classicMediumTotalTime += timer;
                }
                if (difficulty === Difficulty.Difficult) {
                    newStats.classicDifficultWins += 1;
                    newStats.classicDifficultTotalTime += timer;
                }
            } else if (gameMode === GameMode.SudokuX) {
                newStats.sudokuXWins += 1;
                newStats.sudokuXTotalTime += timer;
            }
            if (hintsUsed === 0) {
                newStats.noHintsWin = true;
            }
            setStats(newStats);
            storage.saveStats(newStats);

            const { allUnlockedIds } = storage.checkAndUnlockAchievements(newStats);
            setUnlockedAchievements(allUnlockedIds);
            if (hintsUsed === 0) {
                newStats.noHintsWin = false;
            }

            const key = `${gameMode}-${difficulty}`;
            const newScoreEntry: ScoreEntry = { time: timer, date: Date.now() };
            const newHighScores = {...highScores};
            const existingScores = newHighScores[key] || [];
            const updatedScores = [...existingScores, newScoreEntry]
                .sort((a, b) => a.time - b.time)
                .slice(0, 5);
            newHighScores[key] = updatedScores;
            setHighScores(newHighScores);
            storage.saveHighScores(newHighScores);

            if (activeLevel) {
                const stars = starsForResult(hintsUsed, lives);
                const updatedProgress = storage.recordLevelWin(progress, activeLevel.id, stars, activeLevel.coinReward, activeLevel.pieceId);
                setProgress(updatedProgress);
                storage.saveProgress(updatedProgress);

                const lighthouse = getLighthouseById(activeLevel.lighthouseId);
                const piece = lighthouse?.pieces.find(p => p.id === activeLevel.pieceId);
                const isLighthouseComplete = !!lighthouse && lighthouse.pieces.every(p => updatedProgress.unlockedPieceIds.includes(p.id));
                const hasNextLevel = !!getLevelById(activeLevel.id + 1) && updatedProgress.currentLevelId > activeLevel.id;

                setSagaWinInfo({
                    stars,
                    coins: activeLevel.coinReward,
                    pieceName: piece?.name ?? '',
                    pieceDetail: piece?.detail ?? '',
                    pieceKind: piece?.kind ?? 'structure',
                    lighthouseName: lighthouse?.name ?? '',
                    lighthouseDescription: lighthouse?.description ?? '',
                    lighthouseQuote: lighthouse?.quote ?? '',
                    isLighthouseComplete,
                    hasNextLevel,
                });
            }
        }
    };

    const handleGoToMenu = () => {
        if (gameState === 'playing') {
            const newStats = {...stats, winStreak: 0};
            setStats(newStats);
            storage.saveStats(newStats);
        }
        setGameState('idle');
        setActiveTab(activeLevel ? 'camino' : 'jugar');
    };

    const handleContinueWithAd = () => {
        if (isShowingAd) return;
        setIsShowingAd(true);

        showRewardedAd(() => {
            // On Reward
            setLives(1);
            setGameState('playing');
        }, () => {
            // On Closed
            setIsShowingAd(false);
        });
    };

    const selectedCellNotes = selectedCell && userBoard ? userBoard[selectedCell.row][selectedCell.col].notes : [];
    const selectedCellValue = selectedCell && userBoard ? userBoard[selectedCell.row][selectedCell.col].value : null;

    // Add extra padding at the bottom for mobile devices to accommodate the banner ad
    const isNative = Capacitor.isNativePlatform();
    const containerPadding = isNative ? 'pb-20' : '';

    const isPlayingScreen = gameState !== 'idle' && userBoard && difficulty && gameMode;

    return (
        <div className="min-h-screen flex flex-col bg-sand dark:bg-night text-ink dark:text-sand">
            {isPlayingScreen ? (
                <div className={`w-full max-w-lg md:max-w-2xl lg:max-w-3xl mx-auto flex flex-col flex-1 py-2 px-1 sm:p-4 ${containerPadding}`}>
                    {gameState === 'won' && (
                        <WinDialog onNewGame={handleGoToMenu} onNextGame={handleNextGame} time={timer} score={score} saga={sagaWinInfo} />
                    )}
                    {gameState === 'gameOver' && (
                        <GameOverDialog
                            onRestart={handleRestartFromGameOver}
                            onNewGame={handleGoToMenu}
                            onWatchAd={handleContinueWithAd}
                            saga={activeLevel ? { lighthouseName: getLighthouseById(activeLevel.lighthouseId)?.name ?? '', pieceName: getLighthouseById(activeLevel.lighthouseId)?.pieces.find(p => p.id === activeLevel.pieceId)?.name ?? '' } : null}
                        />
                    )}
                    {(gameState === 'playing' || (gameState === 'gameOver' && lives > 0)) && (
                        <>
                            <Header
                                difficulty={difficulty!}
                                gameMode={gameMode!}
                                onNewGame={handleGoToMenu}
                                onReset={handleReset}
                                timer={timer}
                                lives={lives}
                                onToggleTheme={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
                            />
                            <BoardComponent
                                board={userBoard!}
                                solution={solution!}
                                selectedCell={selectedCell}
                                onCellClick={handleCellClick}
                                isHintActive={isHintActive}
                                gameMode={gameMode!}
                            />
                            <Controls
                                onNumberClick={handleNumberInput}
                                onErase={handleErase}
                                onUndo={handleUndo}
                                onNotesToggle={() => setIsNotesMode(!isNotesMode)}
                                isNotesMode={isNotesMode}
                                isHintActive={isHintActive}
                                canUndo={history.length > 1}
                                onGetHintWithAd={handleGetHintWithAd}
                                isShowingAd={isShowingAd}
                                selectedCellNotes={selectedCellNotes}
                                selectedCellValue={selectedCellValue}
                                board={userBoard!}
                            />
                        </>
                    )}
                </div>
            ) : (
                <>
                    <TopBar title={TAB_TITLES[activeTab]} currentLevelId={progress.currentLevelId} coins={progress.coins} streakDays={progress.streakDays} />
                    <main className="flex-1 overflow-y-auto w-full max-w-lg mx-auto pt-16 pb-28">
                        {activeTab === 'camino' && <SagaMapScreen progress={progress} onPlayLevel={handlePlayLevel} />}
                        {activeTab === 'jugar' && <NewGameDialog onStart={handleStartFreePlay} />}
                        {activeTab === 'faros' && <LighthousesScreen progress={progress} onGoToCamino={() => setActiveTab('camino')} />}
                        {activeTab === 'logros' && <MedalsScreen stats={stats} highScores={highScores} unlockedAchievementIds={unlockedAchievements} />}
                    </main>
                    <BottomNav active={activeTab} onChange={setActiveTab} />
                </>
            )}
        </div>
    );
};

export default App;

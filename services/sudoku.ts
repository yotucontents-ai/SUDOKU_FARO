
import { Board, Difficulty, GameMode } from '../types';

const SIZE = 9;
const BOX_SIZE = 3;

function shuffle<T,>(array: T[]): T[] {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

// --- Classic Sudoku ---
function isValid(board: Board, row: number, col: number, num: number): boolean {
    for (let i = 0; i < SIZE; i++) {
        if (board[row][i] === num || board[i][col] === num) return false;
    }
    const startRow = row - (row % BOX_SIZE), startCol = col - (col % BOX_SIZE);
    for (let i = 0; i < BOX_SIZE; i++) {
        for (let j = 0; j < BOX_SIZE; j++) {
            if (board[i + startRow][j + startCol] === num) return false;
        }
    }
    return true;
}

function solve(board: Board): boolean {
    for (let row = 0; row < SIZE; row++) {
        for (let col = 0; col < SIZE; col++) {
            if (board[row][col] === 0) {
                const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
                for (let num of nums) {
                    if (isValid(board, row, col, num)) {
                        board[row][col] = num;
                        if (solve(board)) return true;
                        board[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

// --- Sudoku X ---
function isValidX(board: Board, row: number, col: number, num: number): boolean {
    if (!isValid(board, row, col, num)) return false;
    if (row === col) { // Main diagonal
        for (let i = 0; i < SIZE; i++) if (board[i][i] === num) return false;
    }
    if (row + col === SIZE - 1) { // Anti-diagonal
        for (let i = 0; i < SIZE; i++) if (board[i][SIZE - 1 - i] === num) return false;
    }
    return true;
}

function solveX(board: Board): boolean {
    for (let row = 0; row < SIZE; row++) {
        for (let col = 0; col < SIZE; col++) {
            if (board[row][col] === 0) {
                const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
                for (let num of nums) {
                    if (isValidX(board, row, col, num)) {
                        board[row][col] = num;
                        if (solveX(board)) return true;
                        board[row][col] = 0;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

// --- Generation ---
function createPuzzle(solution: Board, difficulty: Difficulty): Board {
    const puzzle = JSON.parse(JSON.stringify(solution));
    let cellsToRemove = 0;
    switch (difficulty) {
        case Difficulty.Easy: cellsToRemove = 35; break;
        case Difficulty.Medium: cellsToRemove = 50; break;
        case Difficulty.Difficult: cellsToRemove = 60; break;
    }
    
    let attempts = cellsToRemove;
    while (attempts > 0) {
        const row = Math.floor(Math.random() * SIZE);
        const col = Math.floor(Math.random() * SIZE);
        if (puzzle[row][col] !== 0) {
            puzzle[row][col] = 0;
            attempts--;
        }
    }
    return puzzle;
}

export function generatePuzzle(mode: GameMode, difficulty: Difficulty): { puzzle: Board; solution: Board } {
    const solution: Board = Array(SIZE).fill(0).map(() => Array(SIZE).fill(0));

    switch (mode) {
        case GameMode.SudokuX:
            solveX(solution);
            break;
        case GameMode.Classic:
        default:
            solve(solution);
            break;
    }
    
    const puzzle = createPuzzle(solution, difficulty);
    return { puzzle, solution };
}

// --- Solution Checking ---
export function checkSolution(userBoard: Board, solution: Board, mode: GameMode): boolean {
    for (let i = 0; i < SIZE; i++) {
        for (let j = 0; j < SIZE; j++) {
            if (userBoard[i][j] !== solution[i][j]) return false;
        }
    }

    if (mode === GameMode.SudokuX) {
        const diag1 = new Set(), diag2 = new Set();
        for (let i = 0; i < SIZE; i++) {
            diag1.add(userBoard[i][i]);
            diag2.add(userBoard[i][SIZE - 1 - i]);
        }
        if (diag1.size !== SIZE || diag2.size !== SIZE) return false;
    }

    return true;
}

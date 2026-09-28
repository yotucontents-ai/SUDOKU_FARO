import React from 'react';
import { Cell as CellType, Board as BoardType, GameMode } from '../types';
import CellComponent from './Cell';

interface BoardProps {
    board: CellType[][];
    solution: BoardType;
    selectedCell: { row: number, col: number } | null;
    onCellClick: (row: number, col: number) => void;
    isHintActive: boolean;
    gameMode: GameMode;
}

const BoardComponent: React.FC<BoardProps> = ({ board, solution, selectedCell, onCellClick, isHintActive, gameMode }) => {
    return (
        <div className={`relative grid grid-cols-9 bg-primary dark:bg-primary-dark border-4 border-primary dark:border-primary-dark rounded-lg overflow-hidden shadow-2xl my-4 aspect-square ${isHintActive ? 'cursor-pointer' : ''}`}>
            {board.map((row, rIdx) => 
                row.map((cell, cIdx) => (
                    <CellComponent 
                        key={`${rIdx}-${cIdx}`}
                        cell={cell}
                        isSelected={selectedCell?.row === rIdx && selectedCell?.col === cIdx}
                        isRelated={
                            selectedCell ? 
                            (selectedCell.row === rIdx || 
                             selectedCell.col === cIdx || 
                             (Math.floor(selectedCell.row / 3) === Math.floor(rIdx / 3) && Math.floor(selectedCell.col / 3) === Math.floor(cIdx / 3)))
                            : false
                        }
                        isSameNumber={selectedCell ? (board[selectedCell.row][selectedCell.col].value !== 0 && board[selectedCell.row][selectedCell.col].value === cell.value) : false}
                        isIncorrect={cell.value !== 0 && !cell.isGiven && cell.value !== solution[rIdx][cIdx]}
                        onClick={() => onCellClick(rIdx, cIdx)}
                        isHintActive={isHintActive}
                        gameMode={gameMode}
                    />
                ))
            )}
        </div>
    );
};

export default BoardComponent;
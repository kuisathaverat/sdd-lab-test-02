/**
 * Board.tsx - Game board component for tic-tac-toe.
 *
 * Renders the 3×3 grid of squares and manages the visual layout of the game board.
 * Delegates game logic to parent Game component.
 */

import React, { useCallback } from 'react';
import type { BoardState } from '../types/GameTypes';
import Square from './Square';
import styles from './Board.module.css';

interface BoardProps {
  /** The current state of all 9 cells */
  readonly squares: BoardState;
  /** Callback function when a square is clicked, receives the cell index */
  readonly onSquareClick: (index: number) => void;
  /** Optional array of indices that form the winning combination */
  readonly winningSquares?: readonly number[];
}

/**
 * Board Component
 *
 * Manages the visual representation of the tic-tac-toe board.
 * Renders a 3×3 grid using the Square component for each cell.
 * Highlights winning cells if provided.
 *
 * @param props - Component props
 * @returns A div containing the 3×3 game board layout
 */
const Board: React.FC<BoardProps> = ({ squares, onSquareClick, winningSquares = [] }) => {
  const handleSquareClick = useCallback(
    (index: number) => {
      onSquareClick(index);
    },
    [onSquareClick],
  );

  return (
    <div className={styles.board}>
      {squares.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => handleSquareClick(index)}
          isWinning={winningSquares.includes(index)}
        />
      ))}
    </div>
  );
};

export default Board;

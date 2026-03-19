/**
 * Square.tsx - Individual cell component for the tic-tac-toe board.
 *
 * Renders a single clickable cell that displays the current value (X, O, or empty)
 * and handles click events for making moves.
 */

import React, { useCallback } from 'react';
import type { CellValue } from '../types/GameTypes';
import styles from './Square.module.css';

interface SquareProps {
  /** The current value of this cell: 'X', 'O', or null (empty) */
  readonly value: CellValue;
  /** Callback fired when cell is clicked */
  readonly onClick: () => void;
  /** Whether this cell is part of winning combination (for highlighting) */
  readonly isWinning?: boolean;
}

/**
 * Square Component
 *
 * A single cell in the tic-tac-toe board. Displays the player's mark (X or O)
 * or remains empty if no move has been made in this cell.
 *
 * @param props - Component props
 * @returns A button element representing one cell of the game board
 */
const Square: React.FC<SquareProps> = ({ value, onClick, isWinning = false }) => {
  const handleClick = useCallback(() => {
    onClick();
  }, [onClick]);

  return (
    <button
      className={`${styles.square} ${isWinning ? styles.winning : ''}`}
      onClick={handleClick}
      type="button"
      aria-label={`Cell ${value || 'empty'}`}
    >
      {value}
    </button>
  );
};

export default Square;

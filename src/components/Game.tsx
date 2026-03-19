/**
 * Game.tsx - Main game container for tic-tac-toe.
 *
 * Manages overall game state, turn logic, winner detection, and game history.
 * Orchestrates the Board and move handling.
 */

import React, { useState, useCallback, useMemo } from 'react';
import type { BoardState } from '../types/GameTypes';
import { calculateWinner, isBoardFull, getNextPlayer, applyMove } from '../types/GameLogic';
import Board from './Board';
import styles from './Game.module.css';

/**
 * Game Component
 *
 * The main application component that manages the complete tic-tac-toe game.
 * Maintains game history, detects winners and draws, manages turns, and allows
 * jumping to previous game positions.
 *
 * @returns The complete game interface with board and status information
 */
const Game: React.FC = () => {
  // State: Array of board states for each turn (enables undo functionality)
  const [history, setHistory] = useState<readonly BoardState[]>([
    Array(9).fill(null),
  ]);
  // Current move number in history (0-based)
  const [currentMove, setCurrentMove] = useState(0);

  // Calculate current board state based on currentMove
  const currentBoard = useMemo(() => history[currentMove], [history, currentMove]);
  const currentPlayer = useMemo(() => getNextPlayer(currentBoard), [currentBoard]);

  // Calculate game status
  const winner = useMemo(() => calculateWinner(currentBoard), [currentBoard]);
  const isBoardFullValue = useMemo(() => isBoardFull(currentBoard), [currentBoard]);

  /**
   * Handle a square click by applying the move and updating history.
   * Prevents moves if cell is occupied, game is won, or board is full.
   */
  const handleSquareClick = useCallback(
    (index: number) => {
      // Prevent moves if game is already won
      if (winner) {
        return;
      }

      // Prevent moves if cell is already occupied
      if (currentBoard[index] !== null) {
        return;
      }

      // Apply the move
      const newBoard = applyMove(currentBoard as BoardState, currentPlayer, index);

      // Update history: keep moves up to current, then add new move
      const newHistory = [...history.slice(0, currentMove + 1), newBoard];
      setHistory(newHistory);
      setCurrentMove(newHistory.length - 1);
    },
    [currentBoard, currentMove, currentPlayer, winner, history],
  );

  /**
   * Jump to a specific move in history.
   */
  const jumpToMove = useCallback((moveIndex: number) => {
    setCurrentMove(moveIndex);
  }, []);

  /**
   * Reset game to initial state.
   */
  const resetGame = useCallback(() => {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }, []);

  // Determine status message
  let status: string;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isBoardFullValue) {
    status = "It's a Draw!";
  } else {
    status = `Current Player: ${currentPlayer}`;
  }

  // Build move history list
  const moves = history.map((_, moveIndex) => {
    const description = moveIndex === 0 ? 'Go to game start' : `Go to move #${moveIndex}`;
    return (
      <li key={moveIndex}>
        <button
          onClick={() => jumpToMove(moveIndex)}
          className={moveIndex === currentMove ? styles.currentMove : ''}
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className={styles.gameContainer}>
      <div className={styles.gameBoard}>
        <h1>Tic-Tac-Toe</h1>
        <div className={styles.status}>{status}</div>
        <Board squares={currentBoard as BoardState} onSquareClick={handleSquareClick} />
        <button onClick={resetGame} className={styles.resetButton}>
          Reset Game
        </button>
      </div>
      <div className={styles.gameInfo}>
        <h2>Game History</h2>
        <ul className={styles.moveList}>{moves}</ul>
      </div>
    </div>
  );
};

export default Game;

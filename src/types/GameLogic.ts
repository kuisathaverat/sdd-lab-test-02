/**
 * GameLogic.ts - Core game rules and algorithms.
 *
 * This module contains pure functions that implement the rules of Tic-Tac-Toe.
 * These functions are strategy, input-agnostic, and fully testable.
 */

import type { Player, BoardState } from './GameTypes';

/**
 * Determines if a player has won the game.
 *
 * Checks all possible winning combinations (rows, columns, diagonals).
 * Returns the winning player or null if no winner yet.
 *
 * @param squares - The current board state (9 cells, 0-indexed)
 * @returns The winning player ('X' or 'O') or null if no winner
 *
 * @example
 * const board = ['X', 'X', 'X', 'O', 'O', null, null, null, null];
 * calculateWinner(board); // Returns 'X'
 */
export const calculateWinner = (squares: BoardState): Player | null => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    const cellA = squares[a];
    const cellB = squares[b];
    const cellC = squares[c];

    if (cellA && cellA === cellB && cellA === cellC) {
      return cellA as Player;
    }
  }

  return null;
};

/**
 * Checks if the board is completely filled.
 *
 * @param squares - The current board state
 * @returns true if all 9 cells are occupied, false otherwise
 *
 * @example
 * const board = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'O'];
 * isBoardFull(board); // Returns true
 */
export const isBoardFull = (squares: BoardState): boolean => {
  return squares.every((cell) => cell !== null);
};

/**
 * Determines the next player to move.
 *
 * Returns 'O' if X just played, 'X' if O just played.
 * This assumes X always goes first.
 *
 * @param squares - The current board state
 * @returns The player who should move next ('X' or 'O')
 */
export const getNextPlayer = (squares: BoardState): Player => {
  const xCount = squares.filter((cell) => cell === 'X').length;
  const oCount = squares.filter((cell) => cell === 'O').length;

  // X goes first, so if X has played same or more moves, O's turn
  return xCount > oCount ? 'O' : 'X';
};

/**
 * Creates a new board state with a move applied.
 *
 * Returns a new array, never mutates the input.
 * Throws if the target cell is already occupied.
 *
 * @param squares - The current board state
 * @param player - The player making the move
 * @param index - The cell index (0-8)
 * @returns A new board state with the move applied
 * @throws If the cell is already occupied or index is invalid
 *
 * @example
 * const board = Array(9).fill(null);
 * const newBoard = applyMove(board, 'X', 0); // Places X at top-left
 */
export const applyMove = (
  squares: BoardState,
  player: Player,
  index: number,
): BoardState => {
  if (index < 0 || index > 8) {
    throw new Error(`Invalid move index: ${index}`);
  }

  if (squares[index] !== null) {
    throw new Error(`Cell ${index} is already occupied`);
  }

  const newSquares = [...squares];
  newSquares[index] = player;
  return newSquares;
};

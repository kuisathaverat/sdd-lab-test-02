/**
 * GameTypes.ts - Core type definitions for Tic-Tac-Toe game.
 *
 * This module defines the fundamental types that represent game state,
 * moves, and player information. All components should reference these types
 * to ensure type safety across the application.
 */

/** Represents a player in the game: either 'X' or 'O' */
type Player = 'X' | 'O';

/** Represents a single cell in the game board: empty, X, or O */
type CellValue = Player | null;

/** Represents the state of the 3×3 game board as a tuple of 9 cells */
type BoardState = readonly CellValue[];

/**
 * Represents a single move in the game.
 * @property player - The player making the move ('X' or 'O')
 * @property index - The position on the board (0-8, left-to-right, top-to-bottom)
 */
interface Move {
  readonly player: Player;
  readonly index: number;
}

/**
 * Represents the complete game state including history.
 * @property currentBoard - The board state at the current turn
 * @property moves - History of all moves made in order
 * @property currentPlayer - The player whose turn it is
 */
interface GameState {
  readonly currentBoard: BoardState;
  readonly moves: readonly Move[];
  readonly currentPlayer: Player;
}

/**
 * Result of checking the game status.
 * @property winner - The winning player ('X', 'O') or null if no winner yet or game ongoing
 * @property isDraw - True if board is full with no winner
 * @property isGameOver - True if game has concluded (winner or draw)
 */
interface GameStatus {
  readonly winner: Player | null;
  readonly isDraw: boolean;
  readonly isGameOver: boolean;
}

export type { Player, CellValue, BoardState, Move, GameState, GameStatus };

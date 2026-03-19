/**
 * GameLogic.test.ts - Unit tests for game logic functions.
 *
 * Demonstrates testing patterns and ensures game rules are correctly implemented.
 */

import { describe, it, expect } from 'vitest';
import {
  calculateWinner,
  isBoardFull,
  getNextPlayer,
  applyMove,
} from './GameLogic';
import type { BoardState } from './GameTypes';

describe('GameLogic', () => {
  const emptyBoard = Array(9).fill(null) as BoardState;

  describe('calculateWinner', () => {
    it('returns null for empty board', () => {
      expect(calculateWinner(emptyBoard)).toBeNull();
    });

    it('detects X winning in first row', () => {
      const board: BoardState = ['X', 'X', 'X', 'O', 'O', null, null, null, null];
      expect(calculateWinner(board)).toBe('X');
    });

    it('detects O winning in second row', () => {
      const board: BoardState = ['X', 'X', null, 'O', 'O', 'O', 'X', null, null];
      expect(calculateWinner(board)).toBe('O');
    });

    it('detects X winning in first column', () => {
      const board: BoardState = ['X', 'O', 'O', 'X', null, null, 'X', null, null];
      expect(calculateWinner(board)).toBe('X');
    });

    it('detects O winning in diagonal (top-left to bottom-right)', () => {
      const board: BoardState = ['O', 'X', 'X', 'X', 'O', null, null, null, 'O'];
      expect(calculateWinner(board)).toBe('O');
    });

    it('detects X winning in diagonal (top-right to bottom-left)', () => {
      const board: BoardState = ['O', 'X', 'X', 'O', 'X', null, 'X', null, null];
      expect(calculateWinner(board)).toBe('X');
    });

    it('returns null for board with no winner', () => {
      const board: BoardState = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', null];
      expect(calculateWinner(board)).toBeNull();
    });
  });

  describe('isBoardFull', () => {
    it('returns false for empty board', () => {
      expect(isBoardFull(emptyBoard)).toBe(false);
    });

    it('returns false for partially filled board', () => {
      const board: BoardState = ['X', 'O', null, 'X', null, null, null, null, null];
      expect(isBoardFull(board)).toBe(false);
    });

    it('returns true for completely filled board', () => {
      const board: BoardState = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'O'];
      expect(isBoardFull(board)).toBe(true);
    });
  });

  describe('getNextPlayer', () => {
    it('returns X for empty board', () => {
      expect(getNextPlayer(emptyBoard)).toBe('X');
    });

    it('returns O after X makes first move', () => {
      const board: BoardState = ['X', null, null, null, null, null, null, null, null];
      expect(getNextPlayer(board)).toBe('O');
    });

    it('returns X after one X and one O move', () => {
      const board: BoardState = ['X', 'O', null, null, null, null, null, null, null];
      expect(getNextPlayer(board)).toBe('X');
    });
  });

  describe('applyMove', () => {
    it('successfully applies a move to empty cell', () => {
      const result = applyMove(emptyBoard, 'X', 0);
      expect(result[0]).toBe('X');
      expect(result[1]).toBe(null);
    });

    it('does not mutate original board', () => {
      const originalBoard = [...emptyBoard];
      applyMove(emptyBoard, 'X', 4);
      expect(emptyBoard).toEqual(originalBoard);
    });

    it('throws error when applying move to occupied cell', () => {
      const board: BoardState = ['X', null, null, null, null, null, null, null, null];
      expect(() => applyMove(board, 'O', 0)).toThrow();
    });

    it('throws error for invalid index (negative)', () => {
      expect(() => applyMove(emptyBoard, 'X', -1)).toThrow();
    });

    it('throws error for invalid index (out of bounds)', () => {
      expect(() => applyMove(emptyBoard, 'X', 9)).toThrow();
    });

    it('returns new board state with move applied', () => {
      const board: BoardState = ['X', 'O', null, null, null, null, null, null, null];
      const result = applyMove(board, 'X', 2);
      expect(result).toEqual(['X', 'O', 'X', null, null, null, null, null, null]);
    });
  });
});

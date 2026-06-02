import { Chess } from "chess.js";
import {
  Square,
  PieceSymbol,
  Move,
  GameStatus,
  Color,
} from "../types/chess.types";

const game = new Chess();

export const makeMove = (
  from: Square,
  to: Square,
  promotion?: PieceSymbol,
): Move | null => {
  try {
    return game.move({ from, to, promotion });
  } catch {
    return null;
  }
};

export const isGameOver = (): boolean => {
  return game.isGameOver();
};

export const resetGame = (): void => {
  game.reset();
};

export const getMoveHistory = (): Move[] => {
  return game.history({ verbose: true });
};

export const getBoardFEN = (): string => {
  return game.fen();
};

export const loadFEN = (fen: string): void => {
  game.load(fen);
};

export const getTurn = (): Color => {
  return game.turn();
};

export const isCheck = (): boolean => {
  return game.inCheck();
};

export const getGameStatus = (): GameStatus => {
  if (game.isCheckmate()) return GameStatus.CHECKMATE;
  if (game.isStalemate()) return GameStatus.STALEMATE;
  if (game.isDraw()) return GameStatus.DRAW;
  return GameStatus.ONGOING;
};

export const getLegalMoves = (square?: Square): Move[] => {
  return square
    ? game.moves({ square, verbose: true })
    : game.moves({ verbose: true });
};

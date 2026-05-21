import { create } from "zustand";
import {
  getBoardFEN,
  getTurn,
  getLegalMoves,
  getGameStatus,
  makeMove,
  loadFEN,
  resetGame,
} from "../logic/chessEngine";
import type { Square, Move, GameStatus, Color } from "../types/chess.types";

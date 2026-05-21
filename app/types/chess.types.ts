export type { Square, Color, PieceSymbol, Move } from "chess.js";

export const GameStatus = {
  ONGOING: "ongoing",
  CHECKMATE: "checkmate",
  STALEMATE: "stalemate",
  DRAW: "draw",
  RESIGNATION: "resignation",
  TIMEOUT: "timeout",
} as const;

export type GameStatus = (typeof GameStatus)[keyof typeof GameStatus];

export const ClockState = {
  RUNNING: "running",
  PAUSED: "paused",
  STOPPED: "stopped",
} as const;

export type ClockState = (typeof ClockState)[keyof typeof ClockState];

export const DrawOfferStatus = {
  NONE: "none",
  OFFERED: "offered",
} as const;

export type DrawOfferStatus =
  (typeof DrawOfferStatus)[keyof typeof DrawOfferStatus];

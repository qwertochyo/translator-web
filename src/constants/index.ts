export const MAX_BODY_BYTES = 64 * 1024;

export const HEALTH_REFETCH_INTERVAL_MS = 10 * 1000;

export const HEALTH_QUERY_KEY = ["health"] as const;

export const REPOSITORY_URL = "https://github.com/deadsnxcks/translator-ccp-c";

export const SERVER_ADDRESS = "localhost:8080";

export const START_SERVER_COMMAND = "docker compose up --build";

export const INITIAL_CURSOR_POSITION: CursorPosition = { line: 1, column: 1 };

export const MIN_LOADING_MS = 1000;

export const MOBILE_MEDIA_QUERY = "(width < 48rem)";

export interface EditorMarker {
  line: number;
  column: number;
  message: string;
}

export interface CursorPosition {
  line: number;
  column: number;
}

export const HttpStatus = {
  UNPROCESSABLE_ENTITY: 422,
} as const;

export const ServerStatus = {
  CHECKING: "checking",
  ONLINE: "online",
  OFFLINE: "offline",
} as const;
export type ServerStatus = (typeof ServerStatus)[keyof typeof ServerStatus];

export const OutputStatus = {
  IDLE: "idle",
  LOADING: "loading",
  SUCCESS: "success",
  SYNTAX_ERROR: "syntax-error",
  OFFLINE: "offline",
  SERVER_ERROR: "server-error",
  TOO_LARGE: "too-large",
} as const;
export type OutputStatus = (typeof OutputStatus)[keyof typeof OutputStatus];

export const ToastType = {
  SUCCESS: "success",
  ERROR: "error",
} as const;
export type ToastType = (typeof ToastType)[keyof typeof ToastType];

export const MobileTab = {
  SOURCE: "source",
  OUTPUT: "output",
} as const;
export type MobileTab = (typeof MobileTab)[keyof typeof MobileTab];

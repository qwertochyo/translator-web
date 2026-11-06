import type { ApiErrorResponse } from "./types";

import { ApiError, ServerUnavailableError } from "./errors";

const API_URL = "/api";

export const request = async <T>(path: string, init?: RequestInit) => {
  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, init);
  } catch (error) {
    throw new ServerUnavailableError({ cause: error });
  }

  if (response.ok) {
    return (await response.json()) as T;
  }

  if (!response.headers.get("Content-Type")?.includes("application/json")) {
    throw new ServerUnavailableError();
  }

  const body = (await response.json()) as ApiErrorResponse;
  throw new ApiError(response.status, body.error.code, body.error.message);
};

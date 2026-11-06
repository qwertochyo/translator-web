import type { HealthResponse } from "./types";

import { request } from "./request";

export const getHealth = () => request<HealthResponse>("/health");

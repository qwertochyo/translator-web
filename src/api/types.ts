export interface TranslateRequest {
  code: string;
}

export interface TranslateResponse {
  data: string;
}

export interface HealthResponse {
  status: string;
}

export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
  };
}

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

export class ServerUnavailableError extends Error {
  constructor(options?: ErrorOptions) {
    super("Сервер не отвечает", options);
    this.name = "ServerUnavailableError";
  }
}

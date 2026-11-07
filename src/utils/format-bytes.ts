const BYTES_IN_KB = 1024;

const NBSP = "\u00A0";

const kilobytesFormat = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 1,
});

export const formatBytes = (bytes: number) =>
  bytes < BYTES_IN_KB
    ? `${bytes}${NBSP}Б`
    : `${kilobytesFormat.format(bytes / BYTES_IN_KB)}${NBSP}КБ`;

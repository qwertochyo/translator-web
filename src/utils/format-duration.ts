const MS_IN_SECOND = 1000;

const secondsFormat = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 1,
});

export const formatDuration = (ms: number) =>
  ms < MS_IN_SECOND
    ? `${Math.round(ms)} мс`
    : `${secondsFormat.format(ms / MS_IN_SECOND)} с`;

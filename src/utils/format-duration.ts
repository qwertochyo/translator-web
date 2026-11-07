const MS_IN_SECOND = 1000;

const secondsFormat = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 1,
});

export const formatDuration = (ms: number) => {
  const roundedMs = Math.round(ms);

  return roundedMs < MS_IN_SECOND
    ? `${roundedMs} мс`
    : `${secondsFormat.format(roundedMs / MS_IN_SECOND)} с`;
};

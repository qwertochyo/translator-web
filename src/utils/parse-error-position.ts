export interface ErrorPosition {
  line: number;
  byteColumn: number;
  text: string;
}

const ERROR_POSITION_REGEXP = /^строка (\d+), столбец (\d+): /;

export const parseErrorPosition = (message: string): ErrorPosition | null => {
  const match = message.match(ERROR_POSITION_REGEXP);

  if (!match) {
    return null;
  }

  return {
    line: Number(match[1]),
    byteColumn: Number(match[2]),
    text: message.slice(match[0].length),
  };
};

export const byteColumnToCharColumn = (
  lineText: string,
  byteColumn: number,
) => {
  const bytes = new TextEncoder().encode(lineText);
  const textBefore = new TextDecoder().decode(bytes.slice(0, byteColumn - 1));

  return textBefore.length + 1;
};

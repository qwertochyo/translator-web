export const getByteSize = (text: string) =>
  new TextEncoder().encode(text).length;

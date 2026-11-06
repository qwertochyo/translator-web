export const getBodySize = (code: string) => {
  return new TextEncoder().encode(JSON.stringify({ code })).length;
};

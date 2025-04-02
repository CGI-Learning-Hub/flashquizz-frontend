export const generateCodeRandom = () =>
  Array(6)
    .fill(0)
    .map(() => Math.floor(Math.random() * 10))
    .join("");

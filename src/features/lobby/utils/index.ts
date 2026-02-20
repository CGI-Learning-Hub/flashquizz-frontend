export const isValidCode = (code: string): boolean => {
  return code.length === 6 && /^\d{6}$/.test(code);
};

export const formatPunctuation = (text: string) => {
  return text.replace(/ ([?!:;])/g, "\u00A0$1");
};

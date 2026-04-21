export enum ColorPalette {
  PALETTE_1 = "PALETTE_1",
  PALETTE_2 = "PALETTE_2",
  PALETTE_3 = "PALETTE_3",
  PALETTE_4 = "PALETTE_4",
}

export const COLOR_PALETTE_VALUES: Record<ColorPalette, string[]> = {
  [ColorPalette.PALETTE_1]: ["#EA168E", "#C6CACD", "#612570", "#1EAFED", "#000000"],
  [ColorPalette.PALETTE_2]: ["#BDDAA5", "#8FC9AE", "#548E87", "#385B66", "#000000"],
  [ColorPalette.PALETTE_3]: ["#5D576B", "#BDDAA5", "#8FC9AE", "#548E87", "#000000"],
  [ColorPalette.PALETTE_4]: ["#FFC857", "#F7A278", "#F2798F", "#D959A6", "#000000"],
};

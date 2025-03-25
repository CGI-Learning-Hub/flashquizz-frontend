import { Theme } from "@/core/types";

export interface Environment {
  theme: Theme;
  maxSizeFile: string;
  logo?: string | null;
  headerColor?: string | null;
}

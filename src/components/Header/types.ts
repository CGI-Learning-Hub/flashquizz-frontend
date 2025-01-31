export interface HeaderProps {
  logo?: string;
  headerColor?: string;
}

export type ImageData = string[];
export type ErrorData = { error: string };

export type ApiResponse = ImageData | ErrorData;

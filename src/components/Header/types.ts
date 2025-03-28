export type ImageData = string[];
export type ErrorData = { error: string };

export type ApiResponse = ImageData | ErrorData;

export type HeaderWrapperProps = {
  headerColor: string;
};

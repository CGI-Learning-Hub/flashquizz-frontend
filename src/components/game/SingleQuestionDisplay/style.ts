import { SxProps } from "@cgi-learning-hub/ui";

import { centerBoxStyle } from "@/core/style/boxStyles";

export const boxContainerStyle: SxProps = {
  ...centerBoxStyle,
  flexDirection: "column",
  flexGrow: "1",
  gap: "2rem",
};

export const answerQuestionStyle: SxProps = {
  fontStyle: "italic",
  fontSize: "clamp(1.1rem, 0.1vw, 1.5rem)",
};

export const questionTextStyle: SxProps = {
  fontSize: "clamp(2rem, 2vw, 10rem)",
  textAlign: "center",
  wordBreak: "keep-all",
};

export const filePreviewWrapperStyle: SxProps = {
  width: "100%",
  mx: "auto",
  mt: 2,
  display: "flex",
  justifyContent: "center",
  overflow: "hidden",
  maxWidth: 800,
  maxHeight: 400,
  "@media (max-width: 1200px)": {
    maxWidth: 550,
    maxHeight: 300,
  },
  "@media (max-width: 600px)": {
    maxWidth: "100%",
    maxHeight: 200,
  },
  "& img": {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
};

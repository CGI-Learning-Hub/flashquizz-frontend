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
};

import { SxProps, Theme } from "@cgi-learning-hub/ui";

export const containerAnswerDisplayStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
  marginTop: "1rem",
  gap: "1.5rem",
};

export const titleQuestionAnswerStyle: SxProps<Theme> = theme => ({
  fontSize: "clamp(1rem, 2vw, 3rem)",
  fontWeight: "400",
  wordBreak: "keep-all",
  [theme.breakpoints.down("tablet")]: {
    fontWeight: "600",
  },
});

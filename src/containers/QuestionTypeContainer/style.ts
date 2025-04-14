import { SxProps } from "@cgi-learning-hub/ui";

export const paperStyle: SxProps = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  minWidth: "5rem",
  width: "5rem",
  height: "fit-content",
  "@media (max-width: 950px)": {
    flexDirection: "column",
    width: "100%",
  },
};

export const buttonListStyle: SxProps = {
  listStyle: "none",
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-evenly",
  alignItems: "center",
  height: "100%",
  width: "100%",
  "@media (min-width: 950px)": {
    padding: "1.8rem 0",
    gap: "1rem",
    flexDirection: "column",
  },
};

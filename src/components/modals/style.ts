import { SxProps, Theme } from "@cgi-learning-hub/ui";

export const contentStyle: SxProps = {
  padding: "0 2.5rem",
};

export const contentTextStyle: SxProps = {
  marginBottom: "1rem",
};

export const modalHeaderStyle: SxProps = {
  padding: "2rem 0 0 2.5rem",
};

export const titleStyle: SxProps = {
  color: theme => (theme as unknown as Theme).palette.grey.darker ?? "#383D3E",
  fontSize: "1.75rem",
  fontWeight: "600",
  marginBottom: "0.5rem",
};

export const buttonContainerStyle: SxProps = {
  py: 3,
  display: "flex",
  justifyContent: "flex-end",
  gap: 1,
};

export const allZoneStyle: SxProps = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  gap: "2rem",
  padding: "1rem 1rem 5rem 1rem",
};

export const addZoneItemStyle: SxProps = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: 1,
  padding: "1rem",
  width: "15rem",
  height: "7rem",
};

export const cancelBtnStyle: SxProps = {
  color: "grey.dark",
  padding: "0 1rem",
};

export const actionBtnStyle: SxProps = {
  padding: "0 1rem",
};

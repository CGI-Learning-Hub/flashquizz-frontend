import { Button, Stack } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { IGamePresentationHeaderProps } from "./types";

export const GamePresentationHeader: FC<IGamePresentationHeaderProps> = ({ width, onClickStop }) => {
  const { t } = useTranslation();

  return (
    <Stack
      justifySelf="center"
      justifyContent="flex-end"
      sx={{
        width: width ?? "auto",
        visibility: width === null ? "hidden" : "visible",
      }}>
      <Button variant="contained" color="primary" startIcon={<LogoutIcon />} onClick={onClickStop} sx={{ ml: "auto" }}>
        {t("flashquizz.game.stop.presentation")}
      </Button>
    </Stack>
  );
};

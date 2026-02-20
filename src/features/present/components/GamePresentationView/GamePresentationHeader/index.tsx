import { Button, Stack } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useSlideContainer } from "@/shared/providers/SlideContainerProvider";

import { IGamePresentationHeaderProps } from "./types";

export const GamePresentationHeader: FC<IGamePresentationHeaderProps> = ({ onClickStop }) => {
  const { t } = useTranslation();
  const { contentWidth } = useSlideContainer();

  if (!contentWidth) {
    return null;
  }

  return (
    <Stack justifyContent="flex-end" sx={{ width: contentWidth }}>
      <Button variant="contained" color="primary" startIcon={<LogoutIcon />} onClick={onClickStop} sx={{ ml: "auto" }}>
        {t("flashquizz.game.stop.presentation")}
      </Button>
    </Stack>
  );
};

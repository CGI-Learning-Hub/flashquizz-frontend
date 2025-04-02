import { Box } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { GameAuthorHeader } from "@/components/GameAuthorHeader";
import { FirstSlide } from "@/components/slides/FirstSlide";

export const GamePresentationView: FC = () => {
  const { t } = useTranslation();

  return (
    <Box height="100%" display="flex" flexDirection="column" alignItems="center">
      <GameAuthorHeader
        handleClick={() => {}}
        buttonText={t("flashquizz.game.stop.presentation")}
        buttonIcon={<LogoutIcon />}
      />
      <Box height="100%" width="auto" maxWidth="100%" sx={{ aspectRatio: "16/9" }}>
        <FirstSlide title="Le titre de mon quizz" isPresentation />
      </Box>
    </Box>
  );
};

import { Box } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { GamePresentationHeader } from "@/components/headers/GamePresentationHeader";
import { FirstSlide } from "@/components/slides/FirstSlide";
import { PresentationStartSlide } from "@/components/slides/PresentationStartSlide";
// import { PresentationWaitingSlide } from "@/components/slides/PresentationWaitingSlide";
// import { useEnvironment } from "@/providers/EnvironmentProvider";
import { useGameProvider } from "@/providers/GameProvider";

export const GamePresentationView: FC = () => {
  const { t } = useTranslation();
  // const environment = useEnvironment();
  const { isStarted } = useGameProvider();

  return (
    <Box height="100%" display="flex" flexDirection="column" alignItems="center">
      <GamePresentationHeader
        handleClick={() => {}}
        buttonText={t("flashquizz.game.stop.presentation")}
        buttonIcon={<LogoutIcon />}
      />
      <Box height="100%" width="auto" maxWidth="100%" sx={{ aspectRatio: "16/9" }}>
        {!isStarted && (
          <FirstSlide
            title="Le titre de mon quizz" // TODO à changer
            isPresentation
          />
        )}
        {/* {isStarted && (
          <PresentationWaitingSlide
            title="Le quizz va démarrer..." // TODO à changer
            timerDuration={parseInt(environment.transitionTime)}
          />
        )} */}
        {isStarted && <PresentationStartSlide />}
      </Box>
    </Box>
  );
};

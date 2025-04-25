import { Box } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { GamePresentationHeader } from "@/components/headers/GamePresentationHeader";
import { FirstSlide } from "@/components/slides/FirstSlide";
import { PresentationEndSlide } from "@/components/slides/PresentationEndSlide";
// import { PresentationClassementSlide } from "@/components/slides/PresentationClassementSlide";
// import { PresentationResultsSlide } from "@/components/slides/PresentationResultsSlide";
// import { PresentationStartSlide } from "@/components/slides/PresentationStartSlide";
// import { PresentationWaitingSlide } from "@/components/slides/PresentationWaitingSlide";
// import { Slide } from "@/components/slides/Slide";
// import { PresentationQuestionSlide } from "@/components/slides/PresentationQuestionSlide";
// import { QuestionType } from "@/core/enum/questionType";
// import { useEnvironment } from "@/providers/EnvironmentProvider";
import { useGameProvider } from "@/providers/GameProvider";

export const GamePresentationView: FC = () => {
  const { t } = useTranslation();
  // const environment = useEnvironment();
  const { isStarted } = useGameProvider();

  // ! QUESTION
  // const mockQuestion = {
  //   id: 5,
  //   type: QuestionType.MULTIPLE,
  //   orderNum: 5,
  //   title: "Question Culture Générale",
  //   time: 30,
  //   poll: false,
  //   scoreable: true,
  //   questionText: "Quel est la couleur du petit dinosaure",
  //   mediaFile: null,
  //   mediaLink: null,
  //   mediaType: null,
  //   choices: [],
  //   completeMediaType: null,
  // };

  return (
    <Box height="100%" display="flex" flexDirection="column" alignItems="center">
      <GamePresentationHeader
        handleClick={() => {}}
        buttonText={t("flashquizz.game.stop.presentation")}
        buttonIcon={<LogoutIcon />}
      />
      <Box height="100%" width="auto" maxWidth="100%" sx={{ aspectRatio: "16/9" }} position="relative">
        {!isStarted && <FirstSlide title="Le titre de mon quizz" isPresentation />}
        {/* {isStarted && (
          <PresentationWaitingSlide
            title="Le quizz va démarrer..."
            timerDuration={parseInt(environment.transitionTime)}
          />
        )} */}
        {/* {isStarted && <PresentationStartSlide />} */}
        {/* {isStarted && (
          <Box width="100%" height="auto" sx={{ aspectRatio: "16/9" }} position="relative">
            <Slide question={mockQuestion} />
          </Box>
        )} */}
        {/* {isStarted && <PresentationResultsSlide question={mockQuestion} />} */}
        {/* {isStarted && <PresentationClassementSlide />} */}
        {isStarted && <PresentationEndSlide />}
      </Box>
    </Box>
  );
};

import { Box, Typography, useMediaQuery, useTheme } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";
import { ColorFormat } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/Choice.model";

import { AnswerSelector } from "../Answers";
import { DisplaySelectedChoices } from "../DisplaySelectedChoices";
import { containerAnswerDisplayStyle, titleQuestionAnswerStyle } from "./style";
import { IAnswersDisplayProps } from "./types";

const multipleChoiceAnswers: IChoice[] = [
  { id: 1, title: "Direction générale de l'administration et de la fonction publique", isCorrect: true },
  { id: 2, title: "Délégation Générale de l'Agriculture Française Planifiée", isCorrect: false },
  { id: 3, title: "Direction générale des finances publiques", isCorrect: false },
  { id: 4, title: "Direction générale de l'aviation et des forces de protection publique", isCorrect: false },
  { id: 5, title: "Délégation Générale des Affaires Françaises du Pétrole", isCorrect: false },
  {
    id: 6,
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam et fringilla sem, sit amet egestas purus. Sed ullamcorper faucibus cras amet..",
    isCorrect: false,
  },
  { id: 7, title: "Délégation Générale des Affaires Françaises du Pétrole .........", isCorrect: false },
  { id: 8, title: "Direction générale des forces publiques", isCorrect: false },
];
/*const answerBolean: IChoice[] = [
  { id: 1, title: "Vrai", isCorrect: false },
  { id: 2, title: "Faux", isCorrect: true },
];*/

export const AnswersDisplay: FC<IAnswersDisplayProps> = ({ logout, titleQuiz }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [questionType] = useState<QuestionType>(QuestionType.MULTIPLE);
  const [choices] = useState<IChoice[]>(multipleChoiceAnswers);
  const [selectedChoices, setSelectedChoices] = useState<IChoice[]>([]);
  const [isValidated, setIsValidated] = useState<boolean>(false);
  /*setIsValidated quand la réponse est validée choix sélectionné ou plusieurs choix sélectionnés  */
  const [isTimerFinished, setIsTimerFinished] = useState<boolean>(false);
  /*setIsFinished quand le timer est terminé ou  que tout le monde à répondu ou que le présentateur à cloturer la réponse*/
  const isMobile = useMediaQuery("(max-width: 576px)");
  const [countdown, setCountdown] = useState(3);
  const [showDisplaySelectedChoices, setShowDisplaySelctedChoices] = useState<boolean>(false);

  useEffect(() => {
    if (countdown > 0 && isValidated) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => {
        clearTimeout(timer);
      };
    } else if (countdown === 0 && isValidated) {
      setShowDisplaySelctedChoices(true);
    }
  }, [countdown, isValidated]);

  const handleChoiceClick = (choiceId: number) => {
    if (isValidated) return;
    const clickedChoice = choices.find(choice => choice.id === choiceId);
    if (!clickedChoice) return;
    if (questionType === QuestionType.MULTIPLE) {
      const isAlreadySelected = selectedChoices.some(choice => choice.id === choiceId);

      const newSelections = isAlreadySelected
        ? selectedChoices.filter(choise => choise.id !== choiceId)
        : [...selectedChoices, clickedChoice];

      setSelectedChoices(newSelections);
    } else {
      setSelectedChoices([clickedChoice]);
      setIsValidated(true);
    }
  };

  const handleValidate = () => {
    setIsValidated(true);
  };

  const handleTimerFinish = () => {
    setIsTimerFinished(true);
  };

  const circleTimer = 30;
  return (
    <HeaderPlayer handleLogout={logout} titleQuiz={titleQuiz} isMobile={isMobile} timer={circleTimer}>
      <Box sx={containerAnswerDisplayStyle}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography sx={titleQuestionAnswerStyle}>{"Qui a découvert l'Amérique ?"}</Typography>
          {/*TODO add question.questionText*/}
          {!isMobile && (
            <Box display="flex" alignItems="center" gap="1rem">
              <Typography fontSize="clamp(.7rem, 1.1vw, 2rem)" color="text.secondary">
                {t("flashquizz.game.players.answer.timer")}
              </Typography>
              <CircleTimer
                size={70}
                strokeWidth={4}
                fontSize={18}
                duration={circleTimer} //TODO remplacer par question.time
                onComplete={handleTimerFinish}
                color={theme.palette.primary.main as ColorFormat}
                finishedText={t("flashquizz.game.players.answer.countdown.finished")}
              />
            </Box>
          )}
        </Box>
      </Box>
      {!isTimerFinished && !showDisplaySelectedChoices ? (
        <AnswerSelector
          choices={choices}
          questionType={questionType}
          selectedChoices={selectedChoices}
          onChoiceClick={handleChoiceClick}
          handleValidate={handleValidate}
          isValidated={isValidated}
        />
      ) : (
        <DisplaySelectedChoices
          isTimerFinished={isTimerFinished}
          isValidated={isValidated}
          selectedChoices={selectedChoices}
          questionType={questionType}
          choices={choices}
        />
      )}
    </HeaderPlayer>
  );
};

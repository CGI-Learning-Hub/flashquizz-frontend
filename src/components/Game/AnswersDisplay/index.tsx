import { Box, Typography, useMediaQuery, useTheme } from "@cgi-learning-hub/ui";
import { FC, useState } from "react";
import { ColorFormat } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/Choice.model";

import { AnswerSelector } from "../Answers";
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
/*const answerBolean: Choice[] = [
  { id: 1, title: "Vrai", isCorrect: false },
  { id: 2, title: "Faux", isCorrect: true },
];*/

export const AnswersDisplay: FC<IAnswersDisplayProps> = ({ logout, titleQuiz, showAnswers }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [questionType] = useState<QuestionType>(QuestionType.MULTIPLE);
  const [choices] = useState<IChoice[]>(multipleChoiceAnswers);
  const [selectedChoices, setSelectedChoices] = useState<number[]>([]);
  const [isValidated, setIsValidated] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const isMobile = useMediaQuery("(max-width: 576px)");

  const handleChoiceClick = (choiceId: number) => {
    if (isValidated) return;
    if (questionType === QuestionType.MULTIPLE) {
      const newSelectedChoices = selectedChoices.includes(choiceId)
        ? selectedChoices.filter(id => id !== choiceId)
        : [...selectedChoices, choiceId];

      setSelectedChoices(newSelectedChoices);
    } else {
      setSelectedChoices([choiceId]);
      setIsValidated(true);
    }
  };

  const handleValidate = () => {
    setIsValidated(true);
  };

  const handleTimerFinish = () => {
    setIsFinished(true);
  };

  return (
    <HeaderPlayer handleLogout={logout} titleQuiz={titleQuiz} isMobile={isMobile} showAnswers={showAnswers}>
      <Box sx={containerAnswerDisplayStyle}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography sx={titleQuestionAnswerStyle}>{"Qui a découvert l'Amérique ?"}</Typography>
          {/*TODO add question.questionText*/}
          {!isMobile && (
            <Box display="flex" alignItems="center" gap="1rem">
              <Typography fontSize="clamp(.7rem, 1vw, 2rem)" color="text.secondary">
                {t("flashquizz.game.players.answer.timer")}
              </Typography>
              <CircleTimer
                size={50}
                strokeWidth={4}
                fontSize={18}
                duration={14} //TODO remplacer par question.time
                onComplete={handleTimerFinish}
                color={theme.palette.primary.main as ColorFormat}
              />
            </Box>
          )}
        </Box>
      </Box>
      {!isFinished ? (
        <AnswerSelector
          choices={choices}
          questionType={questionType}
          selectedChoices={selectedChoices}
          onChoiceClick={handleChoiceClick}
          handleValidate={handleValidate}
          isValidated={isValidated}
        />
      ) : (
        !isValidated && (
          <Box display="flex" justifyContent="center" alignItems="center" margin="5%">
            <Typography>{t("flashquizz.game.players.answer.no.answer")}</Typography>
          </Box>
        )
      )}
    </HeaderPlayer>
  );
};

import { Stack, Typography } from "@cgi-learning-hub/ui";
import StarIcon from "@mui/icons-material/Star";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { QuestionIcon } from "@/components/QuestionIcon";
import { ResultsGraph } from "@/components/ResultsGraph";
import { RANK } from "@/core/enum/rank";

import { StyledButton } from "../Slide/style";
import { slideHeaderTitleStyle } from "./style";
import { IPresentationResultsSlideProps } from "./types";

export const PresentationResultsSlide: FC<IPresentationResultsSlideProps> = ({
  quizz,
  question,
  allResults,
  gameMembersSize = 0,
  maxQuestionSize = 0,
  currentQuestionNumber = 0,
  allAnswersSize = 0,
  showRanking,
  showNextQuestion,
}) => {
  const { t } = useTranslation();

  if (!question || !allResults) {
    return null;
  }

  const canShowRanking = question.scoreable && !question.poll;
  const shouldShowRankingButton =
    quizz?.displayRanking === RANK.EVERYTIME && currentQuestionNumber !== maxQuestionSize && canShowRanking;

  return (
    <Stack sx={{ height: "100%" }}>
      <Stack direction="row" justifyContent="space-between" width="100%" height="auto" sx={{ overflow: "hidden" }}>
        <Stack direction="row" alignItems="center" spacing="1.4cqw">
          <QuestionIcon questionType={question.type} color="secondary" sx={{ fontSize: "2.2cqw" }} />
          <Typography variant="h1" fontSize="1.7cqw" color="secondary" sx={slideHeaderTitleStyle} noWrap>
            {question.title.slice(0, 55)}
          </Typography>
        </Stack>
        <Typography fontSize="1.4cqw" color="text.secondary" noWrap>
          {t("flashquizz.game.playerCount", { count: gameMembersSize })}
        </Typography>
      </Stack>
      <Stack flex={1} justifyContent="space-between" sx={{ marginTop: "1.5cqw" }}>
        <Typography fontSize="1.7cqw" color="text.secondary">
          {t("flashquizz.game.questions.count", {
            questionsCount: currentQuestionNumber,
            maxQuestions: maxQuestionSize,
          })}
        </Typography>
        <Stack alignItems="center">
          <ResultsGraph results={allResults} showCheckIcon={!question.poll} />
          <Typography fontSize="1.4cqw" color="text.secondary">
            {t("flashquizz.game.nb.responses", { nbResponses: allAnswersSize })}
          </Typography>
        </Stack>
        <Stack alignItems="flex-end">
          {shouldShowRankingButton ? (
            <StyledButton variant="contained" color="primary" startIcon={<StarIcon />} onClick={showRanking}>
              {t("flashquizz.game.classement")}
            </StyledButton>
          ) : (
            <StyledButton variant="contained" color="primary" onClick={showNextQuestion}>
              {t("flashquizz.game.next")}
            </StyledButton>
          )}
        </Stack>
      </Stack>
    </Stack>
  );
};

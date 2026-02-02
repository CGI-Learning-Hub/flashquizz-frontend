import { Stack, Typography } from "@cgi-learning-hub/ui";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilledOutlined";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { Classement } from "@/components/Classement";
import { RANK } from "@/core/enum/rank";

import { StyledButton } from "../Slide/style";
import { IPresentationClassementSlideProps } from "./types";

export const PresentationClassementSlide: FC<IPresentationClassementSlideProps> = ({
  quizz,
  currentQuestionNumber = 0,
  maxQuestionSize = 0,
  rankingList,
  showNextQuestion,
}) => {
  const { t } = useTranslation();

  if (!rankingList) {
    return null;
  }

  return (
    <Stack sx={{ height: "100%" }}>
      <Typography fontSize="1.7cqw" color="text.secondary">
        {t("flashquizz.game.questions.count", {
          questionsCount: currentQuestionNumber,
          maxQuestions: maxQuestionSize,
        })}
      </Typography>
      <Stack flex={1} alignSelf="center" sx={{ width: "50%", minHeight: 0 }}>
        <Classement rankingList={rankingList} />
      </Stack>
      {quizz?.displayRanking === RANK.EVERYTIME && currentQuestionNumber !== maxQuestionSize && (
        <Stack alignItems="flex-end">
          <StyledButton
            variant="contained"
            color="primary"
            startIcon={<PlayCircleFilledIcon />}
            onClick={showNextQuestion}>
            {t("flashquizz.game.next.question")}
          </StyledButton>
        </Stack>
      )}
    </Stack>
  );
};

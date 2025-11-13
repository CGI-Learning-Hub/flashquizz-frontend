import { Box, Button, Typography } from "@cgi-learning-hub/ui";
import StarIcon from "@mui/icons-material/StarOutlined";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { PresentationSlide } from "@/components/slides/PresentationSlide";
import { QuestionType } from "@/core/enum/questionType";
import { RANK } from "@/core/enum/rank";
import { useSlideSize } from "@/providers/SlideSizeProvider";

import { ScaledButtonContainer } from "./style";
import { IPresentationEndSlide } from "./types";

export const PresentationEndSlide: FC<IPresentationEndSlide> = ({ showRanking, game, gameMembersSize = 0 }) => {
  const { t } = useTranslation();
  const { textFontSize, scale, subTextFontSize, slideGap } = useSlideSize();

  const hasScorableQuestions = game?.quizz.questions.some(
    question => !question.poll && question.type !== QuestionType.PRESENTATION,
  );

  const shouldShowRankingButton = game?.quizz.displayRanking !== RANK.NEVER && hasScorableQuestions;

  return (
    <PresentationSlide gameMembersSize={gameMembersSize} quizzTitle={game?.quizz.title}>
      <Box display="flex" flexDirection="column" justifyContent="space-evenly" alignItems="center" height="100%">
        <Box />
        <Box display="flex" flexDirection="column" alignItems="center" width="100%" gap={`${slideGap}px`}>
          <Typography fontSize={textFontSize} color="text.primary">
            {t("flashquizz.slide.presentation.finished")}
          </Typography>
          {shouldShowRankingButton && (
            <ScaledButtonContainer scale={scale}>
              <Button color="primary" startIcon={<StarIcon />} variant="contained" onClick={showRanking}>
                {t("flashquizz.slide.presentation.final.ranking")}
              </Button>
            </ScaledButtonContainer>
          )}
        </Box>
        <Typography fontSize={subTextFontSize} color="text.primary">
          {t("flashquizz.slide.presentation.end.stop.presentation")}
        </Typography>
      </Box>
    </PresentationSlide>
  );
};

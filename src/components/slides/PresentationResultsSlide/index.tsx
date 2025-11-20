import { Box, Button, Typography } from "@cgi-learning-hub/ui";
import StarIcon from "@mui/icons-material/Star";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { QuestionIcon } from "@/components/QuestionIcon";
import { ResultsGraph } from "@/components/ResultsGraph";
import { PresentationSlide } from "@/components/slides/PresentationSlide";
import { RANK } from "@/core/enum/rank";
import { useSlideSize } from "@/providers/SlideSizeProvider";

import { QuestionIconContainer, slideContentBoxStyle } from "../Slide/style";
import {
  HeaderWrapper,
  ScaledButtonContainer,
  slideHeaderPlayerStyle,
  slideHeaderTitleStyle,
  slideResponsesCountStyle,
  slideResultsGraphContainerStyle,
} from "./style";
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
  const {
    questionIconSize,
    textFontSize,
    slideMinPadding,
    titleFontSize,
    headerTextFontSize,
    scale,
    graphGap,
    graphLabelFontSize,
    graphValuesFontSize,
    graphPaddingBottom,
    graphIconSize,
    graphDividerWidth,
    graphDividerMargin,
  } = useSlideSize();

  if (!question || !allResults) {
    return null;
  }

  const canShowRanking = question.scoreable && !question.poll;
  const shouldShowRankingButton =
    quizz?.displayRanking === RANK.EVERYTIME && currentQuestionNumber !== maxQuestionSize && canShowRanking;

  return (
    <PresentationSlide header={false}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="start"
        width="100%"
        height="auto"
        sx={{ overflow: "hidden" }}>
        <HeaderWrapper gap={slideMinPadding}>
          <QuestionIconContainer iconSize={questionIconSize} sx={{ flexShrink: 0 }}>
            <QuestionIcon width="100%" height="100%" questionType={question.type} color="secondary" />
          </QuestionIconContainer>
          <Typography variant="h1" fontSize={titleFontSize} color="secondary" sx={slideHeaderTitleStyle} noWrap>
            {question.title.slice(0, 55)}
          </Typography>
        </HeaderWrapper>
        <Box sx={slideHeaderPlayerStyle}>
          <Typography fontSize={headerTextFontSize} color="text.secondary" noWrap>
            {`${t("flashquizz.game.players")} : ${gameMembersSize}`}
          </Typography>
        </Box>
      </Box>
      <Box sx={slideContentBoxStyle}>
        <Typography
          fontSize={textFontSize * 0.8}
          position="absolute"
          top={slideMinPadding}
          left={slideMinPadding}
          textAlign="center"
          color="text.secondary">
          {t("flashquizz.game.questions.count", {
            questionsCount: currentQuestionNumber,
            maxQuestions: maxQuestionSize,
          })}
        </Typography>

        <Box
          top={slideMinPadding * 3 + 20}
          left={slideMinPadding}
          right={slideMinPadding}
          sx={slideResultsGraphContainerStyle}>
          <ResultsGraph
            results={allResults}
            maxHeight="100%"
            showCheckIcon={!question.poll}
            graphGap={graphGap}
            valuesFontSize={graphValuesFontSize}
            labelFontSize={graphLabelFontSize}
            paddingBottom={graphPaddingBottom}
            iconSize={graphIconSize}
            dividerWidth={graphDividerWidth}
            dividerMargin={graphDividerMargin}
          />
        </Box>

        <Typography fontSize={textFontSize} bottom={slideMinPadding * 4} left="50%" sx={slideResponsesCountStyle}>
          {t("flashquizz.game.nb.responses", { nbResponses: allAnswersSize })}
        </Typography>
      </Box>
      <ScaledButtonContainer scale={scale}>
        {shouldShowRankingButton ? (
          <Button variant="contained" color="primary" startIcon={<StarIcon />} onClick={showRanking}>
            {t("flashquizz.game.classement")}
          </Button>
        ) : (
          <Button variant="contained" color="primary" onClick={showNextQuestion}>
            {t("flashquizz.game.next")}
          </Button>
        )}
      </ScaledButtonContainer>
    </PresentationSlide>
  );
};

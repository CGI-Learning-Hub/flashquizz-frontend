import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { QuestionIcon } from "@/components/QuestionIcon";
import { PresentationSlide } from "@/components/slides/PresentationSlide";
import { useSlideSize } from "@/providers/SlideSizeProvider";

import { QuestionIconContainer } from "../Slide/style";
import { slideTypoStyle } from "./style";
import { IPresentationStartSlideProps } from "./types";

export const PresentationStartSlide: FC<IPresentationStartSlideProps> = ({
  question,
  maxQuestionSize,
  gameMembersSize,
  quizzTitle,
}) => {
  const { t } = useTranslation();
  const { questionIconSize, textFontSize, slideMaxPadding } = useSlideSize();

  if (!question) {
    return null;
  }

  return (
    <PresentationSlide gameMembersSize={gameMembersSize} quizzTitle={quizzTitle}>
      <Box display="flex" flexDirection="column" justifyContent="space-evenly" alignItems="center" height="100%">
        <Typography fontSize={textFontSize} color="text.primary">
          {t("flashquizz.game.lets.go")}
        </Typography>
        <Box
          display="flex"
          alignItems="center"
          flexDirection="column"
          gap={slideMaxPadding * 0.1}
          maxWidth="90%"
          minWidth="0">
          <Box display="flex" alignItems="center" gap=".5rem" minWidth={0}>
            <QuestionIconContainer iconSize={questionIconSize}>
              <QuestionIcon width="100%" height="100%" questionType={question.type} color="secondary" />
            </QuestionIconContainer>
            <Typography fontSize={textFontSize} sx={slideTypoStyle} color="secondary.main">
              {question.title}
            </Typography>
          </Box>
          <Typography fontSize={textFontSize} color="text.secondary">
            {t("flashquizz.game.questions.count", { questionsCount: question.orderNum, maxQuestions: maxQuestionSize })}
          </Typography>
        </Box>
        <Box />
      </Box>
    </PresentationSlide>
  );
};

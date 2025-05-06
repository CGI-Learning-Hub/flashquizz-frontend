import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC, useRef } from "react";
import { useTranslation } from "react-i18next";

import { QuestionIcon } from "@/components/QuestionIcon";
import { PresentationSlide } from "@/components/slides/PresentationSlide";
import { useTransformedSizes } from "@/components/slides/PresentationStartSlide/useTransformedSizes";

import { QuestionIconContainer } from "../Slide/style";
import { IPresentationStartSlideProps } from "./types";

export const PresentationStartSlide: FC<IPresentationStartSlideProps> = ({ question }) => {
  const { t } = useTranslation();
  const parentSlideRef = useRef<HTMLDivElement>(null);
  const { questionIconSize, textFontSize, slidePadding } = useTransformedSizes(parentSlideRef);

  return (
    <PresentationSlide ref={parentSlideRef}>
      <Box display="flex" flexDirection="column" justifyContent="space-evenly" alignItems="center" height="100%">
        <Typography fontSize={textFontSize} color="text.primary">
          {t("flashquizz.game.lets.go")}
        </Typography>
        <Box display="flex" alignItems="center" flexDirection="column" gap={slidePadding * 0.1}>
          <Box display="flex" alignItems="center" gap=".5rem">
            <QuestionIconContainer iconSize={questionIconSize}>
              <QuestionIcon width="100%" height="100%" questionType={question.type} color="secondary" />
            </QuestionIconContainer>
            <Typography fontSize={textFontSize} color="secondary.main">
              {question.title}
            </Typography>
          </Box>
          <Typography fontSize={textFontSize} color="text.secondary">
            {t("flashquizz.game.questions.count", { questionsCount: question.orderNum, maxQuestions: 5 })}
          </Typography>
        </Box>
        <Box />
      </Box>
    </PresentationSlide>
  );
};

import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC, useRef } from "react";
import { useTranslation } from "react-i18next";

import { QuestionIcon } from "@/components/QuestionIcon";
import { PresentationSlide } from "@/components/slides/PresentationSlide";
import { useTransformedSizes } from "@/components/slides/PresentationStartSlide/useTransformedSizes";
import { QUESTION_TYPE } from "@/core/enum/questionType";

import { QuestionIconContainer } from "../Slide/style";
import { PresentationStartSlideProps } from "./types";

export const PresentationStartSlide: FC<PresentationStartSlideProps> = () => {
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
              {/* TODO A CHANGER AVEC LA QUESTION */}
              <QuestionIcon width="100%" height="100%" questionType={QUESTION_TYPE.MULTIPLE} color="secondary" />
            </QuestionIconContainer>
            {/* TODO A CHANGER AVEC LA QUESTION */}
            <Typography fontSize={textFontSize} color="secondary.main">
              {"Question Culture Générale"}
            </Typography>
          </Box>
          {/* TODO A CHANGER AVEC LA QUESTION */}
          <Typography fontSize={textFontSize} color="text.secondary">
            {t("flashquizz.game.questions.count", { questionsCount: 1, maxQuestions: 5 })}
          </Typography>
        </Box>
        <Box />
      </Box>
    </PresentationSlide>
  );
};

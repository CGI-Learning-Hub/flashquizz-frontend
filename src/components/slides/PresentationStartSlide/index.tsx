import { Box, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { QuestionIcon } from "@/components/QuestionIcon";

import { slideTypoStyle } from "./style";
import { IPresentationStartSlideProps } from "./types";

export const PresentationStartSlide: FC<IPresentationStartSlideProps> = ({ question, maxQuestionSize }) => {
  const { t } = useTranslation();

  if (!question) {
    return null;
  }

  return (
    <Stack alignItems="center" height="100%">
      <Typography fontSize="2.3cqw" color="text.primary" sx={{ flex: 1, alignContent: "center" }}>
        {t("flashquizz.game.lets.go")}
      </Typography>
      <Stack direction="row" alignItems="center" spacing="1.5cqw">
        <QuestionIcon questionType={question.type} color="secondary" sx={{ fontSize: "2.2cqw" }} />
        <Typography fontSize="2.3cqw" color="secondary.main" sx={slideTypoStyle}>
          {question.title}
        </Typography>
      </Stack>
      <Typography fontSize="1.7cqw" color="text.secondary" sx={{ marginTop: "1.2cqw" }}>
        {t("flashquizz.game.questions.count", { questionsCount: question.orderNum, maxQuestions: maxQuestionSize })}
      </Typography>
      <Box />
      <Stack flex={1} />
    </Stack>
  );
};

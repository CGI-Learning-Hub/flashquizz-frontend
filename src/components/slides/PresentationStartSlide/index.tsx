import { Box, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { QuestionIcon } from "@/components/QuestionIcon";
import { useGameProvider } from "@/providers/GameProvider";

import { slideTypoStyle } from "./style";

export const PresentationStartSlide: FC = () => {
  const { t } = useTranslation();
  const { currentQuestion, maxQuestionSize } = useGameProvider();

  if (!currentQuestion) {
    return null;
  }

  return (
    <Stack alignItems="center" height="100%">
      <Typography fontSize="2.3cqw" color="text.primary" sx={{ flex: 1, alignContent: "center" }}>
        {t("flashquizz.game.lets.go")}
      </Typography>
      <Stack direction="row" alignItems="center" spacing="1.5cqw">
        <QuestionIcon questionType={currentQuestion.type} color="secondary" sx={{ fontSize: "2.2cqw" }} />
        <Typography fontSize="2.3cqw" color="secondary.main" sx={slideTypoStyle}>
          {currentQuestion.title}
        </Typography>
      </Stack>
      <Typography fontSize="1.7cqw" color="text.secondary" sx={{ marginTop: "1.2cqw" }}>
        {t("flashquizz.game.questionProgress", { current: currentQuestion.orderNum, total: maxQuestionSize })}
      </Typography>
      <Box />
      <Stack flex={1} />
    </Stack>
  );
};

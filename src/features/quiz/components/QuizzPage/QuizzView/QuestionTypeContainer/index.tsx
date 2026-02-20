import { Box, Paper } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useCurrentSlideProvider } from "@/features/quiz/providers/CurrentSlideProvider";

import { QuestionTypeButton } from "./QuestionTypeButton";
import { questionTypeButtons, questionTypeValues } from "./consts";
import { buttonListStyle, paperStyle } from "./style";
import { QuestionTypeContainerProps } from "./types";

export const QuestionTypeContainer: FC<QuestionTypeContainerProps> = ({ question }) => {
  const { t } = useTranslation();
  const { handleQuestionTypeChange } = useCurrentSlideProvider();

  return (
    <Paper sx={paperStyle} elevation={4}>
      <Box component="li" sx={buttonListStyle}>
        {questionTypeButtons.map(type => (
          <Box key={type}>
            <QuestionTypeButton
              label={t(questionTypeValues[type].i18nKey)}
              icon={questionTypeValues[type].icon}
              selected={question.type === type}
              onClick={() => {
                handleQuestionTypeChange(type);
              }}
            />
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

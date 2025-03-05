import { Box, FormGroup, Radio, RadioGroup, TextField, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useChoiceProvider } from "@/providers/ChoicesProvider";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { choiceWrapperSx, choicesTitleWrapperSx, correctAnswerTextSx, formGroupSx, radioGroupSx } from "../style";

export const BooleanChoice: FC = () => {
  const { t } = useTranslation();
  const { currentQuestion } = useCurrentSlideProvider();
  const { setUniqueCorrectAnswer } = useChoiceProvider();
  if (!currentQuestion) {
    return null;
  }

  return (
    <Box>
      <Box sx={choicesTitleWrapperSx}>
        <Typography gutterBottom fontSize=".9rem" fontWeight="600" color="text.secondary">
          {t("flashquizz.slide.choice.label") + " "}
          <Typography component="span" color="error.main">
            {"* "}
          </Typography>
          {":"}
        </Typography>
        {!currentQuestion.poll && (
          <Typography gutterBottom fontSize=".9rem" color="grey.dark" sx={correctAnswerTextSx}>
            {t("flashquizz.slide.choice.right.label")}{" "}
          </Typography>
        )}
      </Box>
      <FormGroup row sx={formGroupSx}>
        <RadioGroup sx={radioGroupSx}>
          {currentQuestion.choices.map(choice => (
            <Box key={choice.id} sx={choiceWrapperSx}>
              <TextField
                color="primary"
                variant="outlined"
                fullWidth
                value={choice.title}
                slotProps={{
                  input: {
                    readOnly: true,
                  },
                }}
              />
              {!currentQuestion.poll && (
                <Radio value={choice.id} checked={choice.isCorrect} onClick={() => setUniqueCorrectAnswer(choice.id)} />
              )}
            </Box>
          ))}
        </RadioGroup>
      </FormGroup>
    </Box>
  );
};

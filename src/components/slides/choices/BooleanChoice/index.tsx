import { Box, FormGroup, Radio, RadioGroup, TextField, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { isEnterPressed } from "@/core/utils";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { IChoice } from "@/types/model/IChoice.model";

import { choiceWrapperSx, choicesTitleWrapperSx, correctAnswerTextSx, radioGroupSx } from "../style";

export const BooleanChoice: FC = () => {
  const { t } = useTranslation();
  const { currentQuestion, handleUpdateChoice } = useCurrentSlideProvider();
  if (!currentQuestion) {
    return null;
  }

  const handleCorrectAnswerChange = (newCorrectChoice: IChoice) => {
    if (newCorrectChoice.isCorrect) return;
    currentQuestion.choices.forEach(choice => {
      if (choice.isCorrect) handleUpdateChoice(choice.id, choice.title, false);
    });
    handleUpdateChoice(newCorrectChoice.id, newCorrectChoice.title, true);
  };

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
            {t("flashquizz.slide.choice.right.label.unique")}
          </Typography>
        )}
      </Box>
      <FormGroup row sx={{ marginBottom: "1rem" }}>
        <RadioGroup sx={radioGroupSx}>
          {currentQuestion.choices.map((choice, index) => (
            <Box key={index} sx={choiceWrapperSx}>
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
                <Radio
                  value={choice.id}
                  checked={choice.isCorrect}
                  onChange={() => {
                    handleCorrectAnswerChange(choice);
                  }}
                  onKeyDown={e => {
                    if (isEnterPressed(e)) {
                      handleCorrectAnswerChange(choice);
                    }
                  }}
                />
              )}
            </Box>
          ))}
        </RadioGroup>
      </FormGroup>
    </Box>
  );
};

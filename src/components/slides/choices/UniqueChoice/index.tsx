import { Box, IconButton, TextField, Typography } from "@cgi-learning-hub/ui";
import ClearIcon from "@mui/icons-material/Clear";
import { Radio, RadioGroup } from "@mui/material";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { MAX_CHOICES_LENGTH, MAX_LENGTH_QUESTION, MIN_CHOICES_LENGTH } from "@/core/consts/const";
import { isEnterPressed } from "@/core/utils";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { IChoice } from "@/types/model/Choice.model";

import { ChoiceInput } from "../ChoiceInput";
import { FormGroupChoices, choiceWrapperSx, choicesTitleWrapperSx, radioGroupSx } from "../style";

export const UniqueChoice: FC = () => {
  const { t } = useTranslation();
  const {
    currentQuestion,
    currentNewChoiceTitle,
    handleNewChoiceTitleChange,
    handleCreateChoice,
    handleDeleteChoice,
    handleUpdateChoice,
  } = useCurrentSlideProvider();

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

  const handleDelete = (choice: IChoice) => {
    if (choice.isCorrect) {
      const firstChoice = currentQuestion.choices.filter(c => c.id !== choice.id)[0];
      handleUpdateChoice(firstChoice.id, firstChoice.title, true);
    }
    handleDeleteChoice(choice.id);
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
        {!currentQuestion.poll && !!currentQuestion.choices.length && (
          <Typography
            gutterBottom
            fontSize=".9rem"
            color="grey.dark"
            marginRight={currentQuestion.choices.length > MIN_CHOICES_LENGTH ? "5.5rem" : "2rem"}>
            {t("flashquizz.slide.choice.right.label.unique")}
          </Typography>
        )}
      </Box>

      <FormGroupChoices row marginChoice={currentQuestion.choices.length > 0}>
        <RadioGroup sx={radioGroupSx}>
          {currentQuestion.choices.map((choice, index) => (
            <Box key={index} sx={choiceWrapperSx}>
              <ChoiceInput index={index} choice={choice} />
              {!currentQuestion.poll && (
                <Radio
                  value={choice.id}
                  checked={choice.isCorrect}
                  onChange={() => {
                    handleCorrectAnswerChange(choice);
                  }}
                  onKeyDown={e => {
                    if (isEnterPressed(e)) handleCorrectAnswerChange(choice);
                  }}
                />
              )}
              {currentQuestion.choices.length > MIN_CHOICES_LENGTH && (
                <IconButton
                  onClick={() => {
                    handleDelete(choice);
                  }}
                  onKeyDown={e => {
                    if (isEnterPressed(e)) handleDelete(choice);
                  }}>
                  <ClearIcon />
                </IconButton>
              )}
            </Box>
          ))}
        </RadioGroup>
      </FormGroupChoices>
      {currentQuestion.choices.length < MAX_CHOICES_LENGTH && (
        <TextField
          color="primary"
          variant="outlined"
          label={t("flashquizz.slide.choice.add")}
          fullWidth
          value={currentNewChoiceTitle}
          onChange={handleNewChoiceTitleChange}
          onBlur={handleCreateChoice}
          onKeyDown={e => {
            if (isEnterPressed(e)) {
              handleCreateChoice();
            }
          }}
          slotProps={{
            htmlInput: { maxLength: MAX_LENGTH_QUESTION },
          }}
        />
      )}
    </Box>
  );
};

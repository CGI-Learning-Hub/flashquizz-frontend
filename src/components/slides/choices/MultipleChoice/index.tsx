import { Box, Checkbox, FormGroup, IconButton, TextField, Typography } from "@cgi-learning-hub/ui";
import ClearIcon from "@mui/icons-material/Clear";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { MAX_CHOICES_LENGTH, MAX_LENGTH_QUESTION, MIN_CHOICES_LENGTH } from "@/core/const";
import { isEnterPressed } from "@/core/utils";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { ChoiceInput } from "../ChoiceInput";
import { FormGroupChoices, choiceWrapperSx, radioGroupSx } from "../style";
import { choicesTitleWrapperSx } from "./style";

export const MultipleChoice: FC = () => {
  const { t } = useTranslation();
  const {
    currentQuestion,
    currentNewChoiceTitle,
    handleNewChoiceTitleChange,
    handleCreateChoice,
    handleDeleteChoice,
    handleUpdateChoice,
  } = useCurrentSlideProvider();

  if (!currentQuestion) return null;

  const nbCorrectAnswers = currentQuestion.choices.filter(choice => choice.isCorrect).length;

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
        {!currentQuestion.poll && !!currentQuestion.choices.length && !!nbCorrectAnswers && (
          <Typography
            gutterBottom
            fontSize=".9rem"
            marginRight={currentQuestion.choices.length > 2 ? "5.5rem" : "2rem"}
            color="grey.dark">
            {nbCorrectAnswers > 1
              ? t("flashquizz.slide.choice.right.label.many")
              : t("flashquizz.slide.choice.right.label")}
          </Typography>
        )}
      </Box>

      <FormGroupChoices row marginChoice={currentQuestion.choices.length > 0}>
        <FormGroup sx={radioGroupSx}>
          {currentQuestion.choices.map((choice, index) => (
            <Box key={index} sx={choiceWrapperSx}>
              <ChoiceInput index={index} choice={choice} />
              {!currentQuestion.poll && (
                <Checkbox
                  value={choice.id}
                  checked={choice.isCorrect}
                  onChange={(_, checked) => {
                    handleUpdateChoice(choice.id, choice.title, checked);
                  }}
                  onKeyDown={e => {
                    if (isEnterPressed(e)) {
                      handleUpdateChoice(choice.id, choice.title, !choice.isCorrect);
                    }
                  }}
                />
              )}
              {currentQuestion.choices.length > MIN_CHOICES_LENGTH && (
                <IconButton
                  onClick={() => {
                    handleDeleteChoice(choice.id);
                  }}
                  onKeyDown={e => {
                    if (isEnterPressed(e)) {
                      handleDeleteChoice(choice.id);
                    }
                  }}>
                  <ClearIcon />
                </IconButton>
              )}
            </Box>
          ))}
        </FormGroup>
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

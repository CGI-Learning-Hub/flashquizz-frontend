import { Box, Checkbox, FormGroup, IconButton, TextField, Typography } from "@cgi-learning-hub/ui";
import ClearIcon from "@mui/icons-material/Clear";
import { FC, useMemo } from "react";
import { useTranslation } from "react-i18next";

import { MAX_LENGTH_QUESTION } from "@/core/const";
import { useChoiceProvider } from "@/providers/ChoicesProvider";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { ChoiceInput } from "../ChoiceInput";
import { FormGroupChoices, choiceWrapperSx, radioGroupSx } from "../style";
import { choicesTitleWrapperSx } from "./style";

export const MultipleChoice: FC = () => {
  const { t } = useTranslation();
  const { currentQuestion } = useCurrentSlideProvider();
  const {
    newChoiceTitle,
    setNewChoiceTitle,
    handleAddChoice,
    handleChoiceTitleChange,
    handleDeleteChoice,
    setMultipleCorrectAnswer,
  } = useChoiceProvider();

  const correctAnswersCount = useMemo(() => {
    if (!currentQuestion?.choices) {
      return 0;
    }
    return currentQuestion.choices.filter(choice => choice.isCorrect).length;
  }, [currentQuestion?.choices]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter") {
      handleAddChoice();
    }
  };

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
        {!currentQuestion.poll && !!currentQuestion.choices.length && !!correctAnswersCount && (
          <Typography
            gutterBottom
            fontSize=".9rem"
            marginRight={currentQuestion.choices.length > 2 ? "5.5rem" : "2rem"}
            color="grey.dark">
            {correctAnswersCount > 1
              ? t("flashquizz.slide.choice.right.label.many")
              : t("flashquizz.slide.choice.right.label")}
          </Typography>
        )}
      </Box>

      <FormGroupChoices row marginChoice={currentQuestion.choices.length > 0}>
        <FormGroup sx={radioGroupSx}>
          {currentQuestion.choices.map((choice, index) => (
            <Box key={index} sx={choiceWrapperSx}>
              <ChoiceInput index={index} choice={choice} handleChoiceTitleChange={handleChoiceTitleChange} />
              {!currentQuestion.poll && (
                <Checkbox
                  value={choice.id}
                  checked={choice.isCorrect}
                  onChange={() => setMultipleCorrectAnswer(choice.id)}
                  onKeyDown={event => {
                    if (event.key === "Enter") {
                      setMultipleCorrectAnswer(choice.id);
                    }
                  }}
                />
              )}
              {currentQuestion.choices.length > 2 && (
                <IconButton
                  onClick={() => handleDeleteChoice(choice.id)}
                  onKeyDown={event => {
                    if (event.key === "Enter") {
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
      {currentQuestion.choices.length < 8 && (
        <TextField
          color="primary"
          variant="outlined"
          label={t("flashquizz.slide.choice.add")}
          fullWidth
          value={newChoiceTitle}
          onChange={e => setNewChoiceTitle(e.target.value)}
          onBlur={handleAddChoice}
          onKeyDown={handleKeyDown}
          slotProps={{
            htmlInput: { maxLength: MAX_LENGTH_QUESTION },
          }}
        />
      )}
    </Box>
  );
};

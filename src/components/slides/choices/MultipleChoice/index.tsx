import { Box, Checkbox, FormGroup, IconButton, TextField, Typography } from "@cgi-learning-hub/ui";
import ClearIcon from "@mui/icons-material/Clear";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useChoiceProvider } from "@/providers/ChoicesProvider";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { choicesTitleWrapperSx, correctAnswerTextSx } from "./style";
import { formGroupSx, radioGroupSx, choiceWrapperSx } from "../style";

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

  // Optionally, add new choice when pressing Enter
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
        {!currentQuestion.poll && (
          <Typography gutterBottom fontSize=".9rem" color="grey.dark" sx={correctAnswerTextSx}>
            {t("flashquizz.slide.choice.right.label")}{" "}
          </Typography>
        )}
      </Box>

      <FormGroup row sx={formGroupSx}>
        <FormGroup sx={radioGroupSx}>
          {currentQuestion.choices.map(choice => (
            <Box key={choice.id} sx={choiceWrapperSx}>
              <TextField
                color="primary"
                variant="outlined"
                fullWidth
                value={choice.title}
                onChange={e => handleChoiceTitleChange(choice.id, e.target.value)}
              />
              {!currentQuestion.poll && (
                <Checkbox
                  value={choice.id}
                  checked={choice.isCorrect}
                  onChange={() => setMultipleCorrectAnswer(choice.id)}
                />
              )}
              {currentQuestion.choices.length > 1 && ( 
                <IconButton onClick={() => handleDeleteChoice(choice.id)}>
                  <ClearIcon />
                </IconButton>
              )}
            </Box>
          ))}
        </FormGroup>
      </FormGroup>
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
      />)}
    </Box>
  );
};

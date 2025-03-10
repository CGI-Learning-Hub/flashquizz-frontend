import { Box, FormGroup, IconButton, TextField, Typography } from "@cgi-learning-hub/ui";
import ClearIcon from "@mui/icons-material/Clear";
import { Radio, RadioGroup } from "@mui/material";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useChoiceProvider } from "@/providers/ChoicesProvider";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { choiceWrapperSx, choicesTitleWrapperSx, formGroupSx, radioGroupSx } from "../style";

export const UniqueChoice: FC = () => {
  const { t } = useTranslation();
  const { currentQuestion } = useCurrentSlideProvider();
  const {
    newChoiceTitle,
    setNewChoiceTitle,
    handleAddUniqueChoice,
    handleChoiceTitleChange,
    handleDeleteChoice,
    setUniqueCorrectAnswer,
  } = useChoiceProvider();

  // Optionally, add new choice when pressing Enter
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter") {
      handleAddUniqueChoice();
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
        {!currentQuestion.poll && currentQuestion.choices.length > 0 && (
          <Typography
            gutterBottom
            fontSize=".9rem"
            color="grey.dark"
            marginRight={currentQuestion.choices.length > 1 ? "5.5rem" : "2rem"}>
            {t("flashquizz.slide.choice.right.label")}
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
                onChange={e => handleChoiceTitleChange(choice.id, e.target.value)}
              />
              {!currentQuestion.poll && (
                <Radio value={choice.id} checked={choice.isCorrect} onClick={() => setUniqueCorrectAnswer(choice.id)} />
              )}
              {currentQuestion.choices.length > 1 && (
                <IconButton onClick={() => handleDeleteChoice(choice.id)}>
                  <ClearIcon />
                </IconButton>
              )}
            </Box>
          ))}
        </RadioGroup>
      </FormGroup>
      {currentQuestion.choices.length < 8 && (
        <TextField
          color="primary"
          variant="outlined"
          label={t("flashquizz.slide.choice.add")}
          fullWidth
          value={newChoiceTitle}
          onChange={e => setNewChoiceTitle(e.target.value)}
          onBlur={handleAddUniqueChoice}
          onKeyDown={handleKeyDown}
        />
      )}
    </Box>
  );
};

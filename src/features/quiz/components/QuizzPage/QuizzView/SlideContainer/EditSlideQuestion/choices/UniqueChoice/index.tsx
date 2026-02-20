import { Box, IconButton, Radio, RadioGroup, TextField, Typography } from "@cgi-learning-hub/ui";
import ClearIcon from "@mui/icons-material/Clear";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useCurrentSlideProvider } from "@/features/quiz/providers/CurrentSlideProvider";
import { useSlidesProvider } from "@/features/quiz/providers/SlidesProvider";
import { useUpdateAllChoicesMutation } from "@/features/quiz/services/question.service";
import { MAX_CHOICES_LENGTH, MAX_LENGTH_QUESTION, MIN_CHOICES_LENGTH } from "@/shared/consts";
import { IChoice } from "@/shared/types/model/IChoice.model";
import { isEnterPressed } from "@/shared/utils/keyboardEvent";

import { ChoiceInput } from "../ChoiceInput";
import { FormGroupChoices, choiceWrapperSx, choicesTitleWrapperSx, radioGroupSx } from "../style";

export const UniqueChoice: FC = () => {
  const { t } = useTranslation();
  const { quizzId } = useSlidesProvider();
  const { currentQuestion, currentNewChoiceTitle, handleNewChoiceTitleChange, handleCreateChoice } =
    useCurrentSlideProvider();
  const [updateAllChoices] = useUpdateAllChoicesMutation();

  if (!currentQuestion) {
    return null;
  }

  const handleCorrectAnswerChange = (newCorrectChoice: IChoice) => {
    if (newCorrectChoice.isCorrect) return;

    const body = currentQuestion.choices.map(choice => ({
      title: choice.title,
      isCorrect: choice.id === newCorrectChoice.id,
    }));

    void updateAllChoices({
      quizzId,
      questionId: currentQuestion.id,
      body,
    })
      .unwrap()
      .catch((error: unknown) => {
        console.error("An error occurred while updating choices", error);
      });
  };

  const handleDelete = (choice: IChoice) => {
    const remainingChoices = currentQuestion.choices.filter(c => c.id !== choice.id);

    if (choice.isCorrect && remainingChoices.length > 0) {
      remainingChoices[0].isCorrect = true;
    }

    const body = remainingChoices.map(c => ({
      title: c.title,
      isCorrect: c.isCorrect,
    }));

    void updateAllChoices({
      quizzId,
      questionId: currentQuestion.id,
      body,
    })
      .unwrap()
      .catch((error: unknown) => {
        console.error("An error occurred while deleting choice", error);
      });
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

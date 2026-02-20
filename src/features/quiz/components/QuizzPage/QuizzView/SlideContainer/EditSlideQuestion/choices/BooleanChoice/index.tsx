import { Box, FormGroup, Radio, RadioGroup, TextField, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useCurrentSlideProvider } from "@/features/quiz/providers/CurrentSlideProvider";
import { useSlidesProvider } from "@/features/quiz/providers/SlidesProvider";
import { useUpdateAllChoicesMutation } from "@/features/quiz/services/question.service";
import { IChoice } from "@/shared/types/model/IChoice.model";
import { isEnterPressed } from "@/shared/utils/keyboardEvent";

import { choiceWrapperSx, choicesTitleWrapperSx, correctAnswerTextSx, radioGroupSx } from "../style";

export const BooleanChoice: FC = () => {
  const { t } = useTranslation();
  const { quizzId } = useSlidesProvider();
  const { currentQuestion } = useCurrentSlideProvider();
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
        console.error("Erreur lors de la mise à jour des choix", error);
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

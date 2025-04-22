import { Box, Button, Typography, useTheme } from "@cgi-learning-hub/ui";
import { Grid } from "@mui/material";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { QuestionType } from "@/core/enum/questionType";

import { booleanColors, colorMap } from "./const";
import { BoxColor, ChoicePaper, boxAnswerLabelStyle } from "./style";
import { IAnswerSelectorProps } from "./types";

export const AnswerSelector: FC<IAnswerSelectorProps> = ({
  choices,
  questionType,
  selectedChoices,
  onChoiceClick,
  handleValidate,
  isValidated,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();

  const getChoiceLetter = (questionType: QuestionType, index: number) => {
    const isMultipleOrUnique = questionType === QuestionType.MULTIPLE || questionType === QuestionType.UNIQUE;
    return isMultipleOrUnique ? String.fromCharCode(65 + index) : "";
  };

  const getChoiceColor = (questionType: QuestionType, letter: string, index: number) => {
    return questionType === QuestionType.BOOLEAN ? booleanColors(theme)[index] : colorMap[letter];
  };

  const isChoiceSelected = (selectedChoices: number[], choiceId: number) => {
    return selectedChoices.includes(choiceId);
  };
  return (
    <Box display="flex" flexDirection="column" gap="1.5rem">
      <Box display="flex" width="100%" justifyContent="flex-start">
        <Typography fontSize="clamp(.8rem, 1vw, 2rem)" color="text.secondary">
          {questionType === QuestionType.MULTIPLE
            ? t("flashquizz.game.players.answer.select.multiple.type")
            : questionType === QuestionType.UNIQUE
              ? t("flashquizz.game.players.answer.select.unique.type")
              : t("flashquizz.game.players.answer.select.boolean.type")}
        </Typography>
      </Box>
      <Grid container columns={{ xs: 1, sm: 2 }} spacing={2}>
        {choices.map((choice, index) => {
          const letter = getChoiceLetter(questionType, index);
          const color = getChoiceColor(questionType, letter, index);
          const isSelected = isChoiceSelected(selectedChoices, choice.id);
          return (
            <Grid size={{ xs: 1, md: 1 }} key={choice.id}>
              <ChoicePaper
                key={choice.id}
                elevation={4}
                onClick={() => {
                  onChoiceClick(choice.id);
                }}
                isSelected={isSelected}
                letterColor={color}
                isValidated={isValidated}>
                <BoxColor color={color}>{getChoiceLetter(questionType, index)}</BoxColor>
                <Box sx={boxAnswerLabelStyle}>
                  <Typography fontSize="clamp(0.8rem, 1vw, 3rem)" variant="body1">
                    {questionType === QuestionType.BOOLEAN ? choice.title.toUpperCase() : choice.title}
                  </Typography>
                </Box>
              </ChoicePaper>
            </Grid>
          );
        })}
      </Grid>
      {questionType === QuestionType.MULTIPLE && (
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
          <Button
            color="primary"
            variant="contained"
            onClick={handleValidate}
            disabled={isValidated || selectedChoices.length === 0}>
            {t("flashquizz.validate")}
          </Button>
        </Box>
      )}
    </Box>
  );
};

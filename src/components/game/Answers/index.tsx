import { Box, Typography, useTheme } from "@cgi-learning-hub/ui";
import { Grid } from "@mui/material";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/IChoice.model";

import { getChoiceLetter } from "../utils";
import { booleanColors, colorMap } from "./const";
import {
  BoxColor,
  ChoicePaper,
  StyledCheckbox,
  ValidateButton,
  ValidateButtonContainer,
  boxAnswerLabelStyle,
} from "./style";
import { IAnswerSelectorProps } from "./types";

export const AnswerSelector: FC<IAnswerSelectorProps> = ({
  choices,
  questionType,
  selectedChoices,
  onChoiceClick,
  handleValidate,
  isValidated,
  isMobile,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();

  const getChoiceColor = (questionType: QuestionType, letter: string, index: number) => {
    return questionType === QuestionType.BOOLEAN ? booleanColors(theme)[index] : colorMap[letter];
  };

  const isChoiceSelected = (selectedChoices: IChoice[], choiceId: number) => {
    return selectedChoices.some(choice => choice.id === choiceId);
  };

  return (
    <Box display="flex" flexDirection="column" gap="1.5rem">
      <Box display="flex" width="100%" justifyContent="flex-start">
        <Typography fontSize="clamp(.8rem, 2vw, 2rem)" color="text.secondary">
          {questionType === QuestionType.MULTIPLE
            ? t("flashquizz.game.players.answer.select.multiple.type")
            : questionType === QuestionType.UNIQUE
              ? t("flashquizz.game.players.answer.select.unique.type")
              : t("flashquizz.game.players.answer.select.boolean.type")}
        </Typography>
      </Box>
      <Grid container columns={{ xs: 1, sm: 2 }} spacing={2} pb={8}>
        {choices.map((choice, index) => {
          const letter = getChoiceLetter(questionType, index);
          const color = getChoiceColor(questionType, letter, index);
          const isSelected = isChoiceSelected(selectedChoices, choice.id);
          return (
            <Grid size={{ xs: 1, md: 1 }} pb={1} key={choice.id}>
              <ChoicePaper
                key={choice.id}
                elevation={4}
                onClick={() => {
                  onChoiceClick(choice.id);
                }}
                isSelected={isSelected}
                letterColor={color}
                isValidated={isValidated}>
                <BoxColor color={color}>{letter}</BoxColor>
                <Box sx={boxAnswerLabelStyle}>
                  <Typography fontSize="clamp(0.875rem, 0.75rem + 0.5vw, 1rem)" variant="body1">
                    {questionType === QuestionType.BOOLEAN ? choice.title.toUpperCase() : choice.title}
                  </Typography>
                </Box>
                {questionType === QuestionType.MULTIPLE && (
                  <Box
                    display="flex"
                    alignItems="center"
                    onClick={e => {
                      e.stopPropagation();
                    }}>
                    <StyledCheckbox
                      checked={isSelected}
                      disabled={isValidated}
                      color="primary"
                      onChange={e => {
                        e.stopPropagation();
                        onChoiceClick(choice.id);
                      }}
                    />
                  </Box>
                )}
              </ChoicePaper>
            </Grid>
          );
        })}
      </Grid>
      {questionType === QuestionType.MULTIPLE && (
        <ValidateButtonContainer isMobile={isMobile}>
          <ValidateButton
            color="primary"
            variant="contained"
            isMobile={isMobile}
            onClick={() => {
              handleValidate();
            }}
            disabled={isValidated || selectedChoices.length === 0}>
            {t("flashquizz.validate")}
          </ValidateButton>
        </ValidateButtonContainer>
      )}
    </Box>
  );
};

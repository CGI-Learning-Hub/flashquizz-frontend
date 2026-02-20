import { Checkbox, Stack, Typography, useMediaQuery, useTheme } from "@cgi-learning-hub/ui";
import { FC, MouseEvent } from "react";

import { getChoiceColor, getChoiceLetter } from "@/features/play/utils";
import { QuestionType } from "@/shared/enums/questionType";
import { useGame } from "@/shared/providers/GameProvider";

import { StyledCard, titleStyle } from "./style";
import { ChoiceCardProps } from "./types";

export const ChoiceCard: FC<ChoiceCardProps> = ({ choice, index, questionType, selected, onClick }) => {
  const theme = useTheme();
  const { validatedAnswers } = useGame();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("laptop"));

  const hasValidated = !!validatedAnswers.length;
  const letter = [QuestionType.MULTIPLE, QuestionType.UNIQUE].includes(questionType) ? getChoiceLetter(index) : null;
  const color = getChoiceColor(questionType, index, theme);

  const handleClick = () => {
    onClick(choice.id);
  };

  const handleCheckboxClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    handleClick();
  };

  return (
    <StyledCard
      variant={selected ? "outlined" : "elevation"}
      elevation={4}
      onClick={handleClick}
      borderColor={color}
      isSelected={selected}
      isValidated={hasValidated}>
      <Stack
        justifyContent="center"
        alignItems="center"
        sx={{
          alignSelf: "stretch",
          width: { mobile: "1.5rem", tablet: "2.5rem", laptop: "3.25rem" },
          bgcolor: color,
        }}>
        {letter ? (
          <Typography
            fontSize={{ mobile: "1rem", tablet: "1.25rem", laptop: "1.5rem" }}
            fontWeight="bold"
            color="common.white">
            {letter}
          </Typography>
        ) : null}
      </Stack>
      <Typography fontSize={{ mobile: "0.875rem", tablet: "1rem", laptop: "1.375rem" }} sx={titleStyle}>
        {questionType === QuestionType.BOOLEAN ? choice.title.toUpperCase() : choice.title}
      </Typography>
      {questionType === QuestionType.MULTIPLE ? (
        <Checkbox
          color="primary"
          size={isLargeScreen ? "large" : "medium"}
          checked={selected}
          onClick={handleCheckboxClick}
          disabled={hasValidated}
          sx={{
            marginX: 1,
          }}
        />
      ) : null}
    </StyledCard>
  );
};

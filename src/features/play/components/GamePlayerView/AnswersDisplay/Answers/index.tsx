import { Button, Grid, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { QuestionType } from "@/shared/enums/questionType";

import { ChoiceCard } from "./ChoiceCard";
import { IAnswerSelectorProps } from "./types";

export const AnswerSelector: FC<IAnswerSelectorProps> = ({
  choices,
  questionType,
  selectedChoiceIds,
  onChoiceClick,
  handleValidate,
  isValidated,
}) => {
  const { t } = useTranslation();

  return (
    <Stack spacing={2} sx={{ paddingBottom: 2 }}>
      <Typography fontSize={{ mobile: "0.875rem", tablet: "1rem", laptop: "1.5rem" }} color="text.secondary">
        {questionType === QuestionType.MULTIPLE
          ? t("flashquizz.game.players.answer.select.multiple.type")
          : questionType === QuestionType.UNIQUE
            ? t("flashquizz.game.players.answer.select.unique.type")
            : t("flashquizz.game.players.answer.select.boolean.type")}
      </Typography>
      <Grid container columns={{ mobile: 1, tablet: 2 }} spacing={{ mobile: 2, tablet: 3 }}>
        {choices.map((choice, index) => (
          <Grid size={1} key={choice.id}>
            <ChoiceCard
              choice={choice}
              index={index}
              questionType={questionType}
              selected={selectedChoiceIds.includes(choice.id)}
              onClick={onChoiceClick}
            />
          </Grid>
        ))}
      </Grid>
      {questionType === QuestionType.MULTIPLE ? (
        <Stack direction="row" justifyContent="flex-end">
          <Button
            variant="contained"
            color="primary"
            onClick={handleValidate}
            disabled={isValidated || selectedChoiceIds.length === 0}>
            {t("flashquizz.validate")}
          </Button>
        </Stack>
      ) : null}
    </Stack>
  );
};

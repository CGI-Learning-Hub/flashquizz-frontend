import { TextField } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { MAX_LENGTH_QUESTION } from "@/core/const";

import { ChoiceInputProps } from "./types";

export const ChoiceInput: FC<ChoiceInputProps> = ({ index, choice, handleChoiceTitleChange }) => {
  const [localTitle, setLocalTitle] = useState(choice.title);
  const { t } = useTranslation();

  useEffect(() => {
    setLocalTitle(choice.title);
  }, [choice.title]);

  return (
    <TextField
      id={`choice-input-${choice.id}`}
      color="primary"
      variant="outlined"
      fullWidth
      value={localTitle}
      onChange={event => setLocalTitle(event.target.value)}
      onBlur={() => {
        if (localTitle) {
          handleChoiceTitleChange(choice.id, localTitle);
          return;
        }
        setLocalTitle(`${t("flashquizz.slide.choice.default")} ${index + 1}`);
        handleChoiceTitleChange(choice.id, `${t("flashquizz.slide.choice.default")} ${index + 1}`);
        return;
      }}
      slotProps={{
        htmlInput: { maxLength: MAX_LENGTH_QUESTION },
      }}
      onFocus={event => {
        event.target.select();
      }}
    />
  );
};

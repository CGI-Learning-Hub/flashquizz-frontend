import { TextField } from "@cgi-learning-hub/ui";
import { FC, KeyboardEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { MAX_LENGTH_QUESTION } from "@/core/const";
import { EVENT_KEY } from "@/core/enum/eventKey";

import { ChoiceInputProps } from "./types";

export const ChoiceInput: FC<ChoiceInputProps> = ({ index, choice, handleChoiceTitleChange }) => {
  const [localTitle, setLocalTitle] = useState(choice.title);
  const { t } = useTranslation();

  useEffect(() => {
    setLocalTitle(choice.title);
  }, [choice.title]);

  const validateInput = () => {
    if (localTitle) {
      handleChoiceTitleChange(choice.id, localTitle);
      return;
    }
    const defaultTitle = `${t("flashquizz.slide.choice.default")} ${index + 1}`;
    setLocalTitle(defaultTitle);
    handleChoiceTitleChange(choice.id, defaultTitle);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === EVENT_KEY.ENTER.toString()) {
      event.preventDefault();
      validateInput();

      const allInteractiveElements = Array.from(
        document.querySelectorAll('input, button, select, textarea, [tabindex]:not([tabindex="-1"])'),
      );

      const currentIndex = allInteractiveElements.findIndex(el => el === event.target);
      if (currentIndex !== -1 && currentIndex < allInteractiveElements.length - 1) {
        (allInteractiveElements[currentIndex + 1] as HTMLElement).focus();
      }
    }
  };

  return (
    <TextField
      id={`choice-input-${choice.id}`}
      color="primary"
      variant="outlined"
      fullWidth
      value={localTitle}
      onChange={event => setLocalTitle(event.target.value)}
      onBlur={validateInput}
      onKeyDown={handleKeyDown}
      slotProps={{
        htmlInput: { maxLength: MAX_LENGTH_QUESTION },
      }}
      onFocus={event => {
        event.target.select();
      }}
    />
  );
};

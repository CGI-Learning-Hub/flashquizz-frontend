import { TextField } from "@cgi-learning-hub/ui";
import { ChangeEvent, FC, KeyboardEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { MAX_LENGTH_QUESTION } from "@/core/consts/const";
import { EventKey } from "@/core/enum/eventKey";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { IChoiceInputProps } from "./types";

export const ChoiceInput: FC<IChoiceInputProps> = ({ index, choice }) => {
  const { handleUpdateChoice } = useCurrentSlideProvider();
  const [localTitle, setLocalTitle] = useState(choice.title);
  const { t } = useTranslation();

  useEffect(() => {
    setLocalTitle(choice.title);
  }, [choice.title]);

  const handleLocalTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setLocalTitle(value);
  };

  const handleBlur = () => {
    if (localTitle) {
      handleUpdateChoice(choice.id, localTitle, choice.isCorrect);
      return;
    }
    const defaultTitle = `${t("flashquizz.slide.choice.default")} ${index + 1}`;
    setLocalTitle(defaultTitle);
    handleUpdateChoice(choice.id, defaultTitle, choice.isCorrect);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === EventKey.ENTER.toString()) {
      event.preventDefault();
      handleBlur();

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
      onChange={handleLocalTitleChange}
      onBlur={handleBlur}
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

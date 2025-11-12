import { TextField } from "@cgi-learning-hub/ui";
import { ChangeEvent, FC, KeyboardEvent, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { MAX_LENGTH_QUESTION } from "@/core/consts/const";
import { EventKey } from "@/core/enum/eventKey";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { IChoiceInputProps } from "./types";

export const ChoiceInput: FC<IChoiceInputProps> = ({ index, choice }) => {
  const { handleUpdateChoice, currentQuestion, setCurrentQuestion } = useCurrentSlideProvider();
  const [localTitle, setLocalTitle] = useState(choice.title);
  const { t } = useTranslation();
  const isSubmitting = useRef(false);

  useEffect(() => {
    setLocalTitle(choice.title);
  }, [choice.title]);

  const handleLocalTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setLocalTitle(event.target.value);
  };

  const handleBlur = () => {
    if (isSubmitting.current) return;
    const titleToSend = localTitle.trim() ? localTitle.trim() : `${t("flashquizz.slide.choice.default")} ${index + 1}`;

    if (currentQuestion) {
      const updated = {
        ...currentQuestion,
        choices: currentQuestion.choices.map(c => (c.id === choice.id ? { ...c, title: titleToSend } : c)),
      };
      setCurrentQuestion(updated);
    }

    setLocalTitle(titleToSend);
    handleUpdateChoice(choice.id, titleToSend, choice.isCorrect);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === EventKey.ENTER.toString()) {
      event.preventDefault();
      isSubmitting.current = true;
      handleBlur();
      isSubmitting.current = false;

      const inputs = Array.from(document.querySelectorAll<HTMLInputElement>('input[type="text"]'));
      const currentIndex = inputs.findIndex(el => el === event.target);
      if (currentIndex >= 0 && currentIndex < inputs.length - 1) {
        inputs[currentIndex + 1].focus();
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
      onFocus={event => {
        event.target.select();
      }}
      slotProps={{
        htmlInput: { maxLength: MAX_LENGTH_QUESTION },
      }}
    />
  );
};

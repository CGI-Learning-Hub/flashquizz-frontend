import { TextField } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";

import { MAX_LENGTH_QUESTION } from "@/core/const";

import { ChoiceInputProps } from "./types";

export const ChoiceInput: FC<ChoiceInputProps> = ({ choice, handleChoiceTitleChange }) => {
  const [localTitle, setLocalTitle] = useState(choice.title);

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
      onBlur={() => handleChoiceTitleChange(choice.id, localTitle)}
      slotProps={{
        htmlInput: { maxLength: MAX_LENGTH_QUESTION },
      }}
      onFocus={event => {
        event.target.select();
      }}
    />
  );
};

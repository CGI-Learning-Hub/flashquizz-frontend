import { TextField } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";

import { ChoiceInputProps } from "./types";

export const ChoiceInput: FC<ChoiceInputProps> = ({ choice, handleChoiceTitleChange }) => {
  const [localTitle, setLocalTitle] = useState(choice.title);

  useEffect(() => {
    setLocalTitle(choice.title);
  }, [choice.title]);

  return (
    <TextField
      color="primary"
      variant="outlined"
      fullWidth
      value={localTitle}
      onChange={e => setLocalTitle(e.target.value)}
      onBlur={() => handleChoiceTitleChange(choice.id, localTitle)}
    />
  );
};

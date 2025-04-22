import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { SelectableButton, buttonBoxSx, buttonIconSx, listElementSx } from "./style";
import { IQuestionTypeButtonProps } from "./types";

export const QuestionTypeButton: FC<IQuestionTypeButtonProps> = ({ label, icon, selected, onClick }) => {
  const Icon = icon;
  return (
    <Box sx={listElementSx}>
      <SelectableButton selected={selected} color="primary" variant="text" fullWidth onClick={onClick}>
        <Box sx={buttonBoxSx}>
          <Icon sx={buttonIconSx} />
          <Typography fontSize="0.8rem">{label}</Typography>
        </Box>
      </SelectableButton>
    </Box>
  );
};

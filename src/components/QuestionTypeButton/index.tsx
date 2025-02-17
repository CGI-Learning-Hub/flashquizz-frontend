import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { SelectableButton, buttonBoxSx, buttonIconSx, listElementSx } from "./style";
import { QuestionTypeButtonProps } from "./types";

export const QuestionTypeButton: FC<QuestionTypeButtonProps> = ({ label, icon: Icon, selected, onClick }) => {
  return (
    <Box component="li" sx={listElementSx}>
      <SelectableButton selected={selected} color="primary" variant="text" fullWidth onClick={onClick}>
        <Box sx={buttonBoxSx}>
          <Icon sx={buttonIconSx} />
          <Typography fontSize="0.8rem">{label}</Typography>
        </Box>
      </SelectableButton>
    </Box>
  );
};

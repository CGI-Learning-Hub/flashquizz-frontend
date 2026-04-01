import { Box, IconButton } from "@cgi-learning-hub/ui";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { FC } from "react";

import { IChevronControlsProps } from "./types";

export const ChevronControls: FC<IChevronControlsProps> = ({ direction, onTopClick, onBottomClick }) => {
  const Icon = direction === "left" ? ChevronLeftIcon : ChevronRightIcon;

  return (
    <Box display="flex" flexDirection="column" gap={1}>
      <IconButton onClick={onTopClick} color="primary" size="small">
        <Icon />
      </IconButton>
      <IconButton onClick={onBottomClick} color="primary" size="small">
        <Icon />
      </IconButton>
    </Box>
  );
};

import { Box, Button } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { IGameAuthorHeaderProps } from "./types";

export const GameAuthorHeader: FC<IGameAuthorHeaderProps> = ({ handleClick, buttonText, buttonIcon }) => {
  return (
    <Box width="100%" marginBottom="1rem">
      <Box marginLeft="auto" width="fit-content">
        <Button color="primary" onClick={handleClick} variant="contained" startIcon={buttonIcon}>
          {buttonText}
        </Button>
      </Box>
    </Box>
  );
};

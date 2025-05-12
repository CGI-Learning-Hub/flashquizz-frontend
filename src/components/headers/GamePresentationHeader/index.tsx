import { Box, Button } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { IGamePresentationHeaderProps } from "@/components/headers/GamePresentationHeader/types";

export const GamePresentationHeader: FC<IGamePresentationHeaderProps> = ({
  handleClick,
  buttonText,
  buttonIcon,
  width,
}) => {
  return (
    <Box width={width} marginBottom="1rem">
      <Box marginLeft="auto" width="fit-content">
        <Button color="primary" onClick={handleClick} variant="contained" startIcon={buttonIcon}>
          {buttonText}
        </Button>
      </Box>
    </Box>
  );
};

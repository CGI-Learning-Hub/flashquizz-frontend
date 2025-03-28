import { Box, useTheme } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { useEnvironment } from "@/providers/EnvironmentProvider";

import { HeaderImgContainer, HeaderWrapper } from "./style";
import { getThemeColor } from "./utils";

export const Header: FC = () => {
  const environment = useEnvironment();
  const theme = useTheme();
  const headerColor = getThemeColor(theme, environment.headerColor);

  return (
    <HeaderWrapper headerColor={headerColor}>
      <Box sx={HeaderImgContainer}>
        <Box height="100%">
          {environment.logo && <Box height="100%" component="img" src={environment.logo} alt="Logo" />}
        </Box>
      </Box>
    </HeaderWrapper>
  );
};

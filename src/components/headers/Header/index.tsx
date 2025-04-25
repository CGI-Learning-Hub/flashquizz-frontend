import { Box, IconButton, Tooltip, useTheme } from "@cgi-learning-hub/ui";
import PowerSettingsNewRoundedIcon from "@mui/icons-material/PowerSettingsNewRounded";
import { signOut } from "next-auth/react";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useEnvironment } from "@/providers/EnvironmentProvider";

import { HeaderImgContainer, HeaderWrapper } from "./style";
import { getThemeColor } from "./utils";

export const Header: FC = () => {
  const environment = useEnvironment();
  const theme = useTheme();
  const { t } = useTranslation();
  const headerColor = getThemeColor(theme, environment.headerColor);

  return (
    <HeaderWrapper headerColor={headerColor}>
      <Box sx={HeaderImgContainer}>
        <Box height="100%">
          {environment.logo && <Box height="100%" component="img" src={environment.logo} alt="Logo" />}
        </Box>
      </Box>
      <Tooltip title={t("flashquizz.logout")}>
        <IconButton
          onClick={() => {
            return void signOut();
          }}
          sx={{ color: "white" }}>
          <PowerSettingsNewRoundedIcon />
        </IconButton>
      </Tooltip>
    </HeaderWrapper>
  );
};

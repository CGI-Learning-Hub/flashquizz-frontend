import { Box, IconButton, Tooltip, useTheme } from "@cgi-learning-hub/ui";
import PowerSettingsNewRoundedIcon from "@mui/icons-material/PowerSettingsNewRounded";
import { signOut, useSession } from "next-auth/react";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useEnvironment } from "@/shared/providers/EnvironmentProvider";
import { triggerLogout } from "@/shared/utils/logoutState";

import { HeaderImgContainer, HeaderWrapper, logoutButtonStyle } from "./style";
import { getThemeColor } from "./utils";

export const Header: FC = () => {
  const environment = useEnvironment();
  const theme = useTheme();
  const { t } = useTranslation();
  const { data: session } = useSession();
  const headerColor = getThemeColor(theme, environment.headerColor);

  const handleLogout = async () => {
    triggerLogout();
    await signOut({ redirect: false });

    if (environment.keycloakIssuer) {
      const idToken = (session as { idToken?: string }).idToken ?? null;

      const logOutUrl = new URL(`${environment.keycloakIssuer}/protocol/openid-connect/logout`);

      if (environment.keycloakPostLogoutRedirectUri) {
        logOutUrl.searchParams.set("post_logout_redirect_uri", environment.keycloakPostLogoutRedirectUri + "/quiz");
      }

      if (environment.keycloakClientId) {
        logOutUrl.searchParams.set("client_id", environment.keycloakClientId);
      }

      if (idToken) {
        logOutUrl.searchParams.set("id_token_hint", idToken);
      }

      window.location.href = logOutUrl.toString();
    }
  };

  return (
    <HeaderWrapper headerColor={headerColor}>
      <Box sx={HeaderImgContainer}>
        <Box height="100%">
          {environment.logo && <Box height="100%" component="img" src={environment.logo} alt="Logo" />}
        </Box>
      </Box>
      <Tooltip title={t("flashquizz.logout")}>
        <IconButton onClick={() => void handleLogout()} sx={logoutButtonStyle}>
          <PowerSettingsNewRoundedIcon />
        </IconButton>
      </Tooltip>
    </HeaderWrapper>
  );
};

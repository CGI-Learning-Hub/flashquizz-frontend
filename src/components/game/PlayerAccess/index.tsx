import { Box, Button, IconButton, TextField, Tooltip, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import PowerSettingsNewRoundedIcon from "@mui/icons-material/PowerSettingsNewRounded";
import { signOut, useSession } from "next-auth/react";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";

import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { isEnterPressed, isValidCode } from "@/core/utils";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { triggerLogout } from "@/utils/logoutState";

import {
  Container,
  FormWrapper,
  buttonStyle,
  logoWrapperStyle,
  logoutButtonStyle,
  textFieldStyle,
  titleStyle,
  userInfoStyle,
  userNameStyle,
} from "./style";
import { IPlayerAccessProps } from "./types";

export const PlayerAccess: FC<IPlayerAccessProps> = ({ handleValidate }) => {
  const environment = useEnvironment();
  const isMobile = useMediaQuery("(max-width: 500px)");
  const [code, setCode] = useState<string>("");
  const { t } = useTranslation();
  const { data: session } = useSession();
  console.log(session);

  const handleCodeValidation = () => {
    if (isValidCode(code)) {
      handleValidate(code);
    }
  };

  const handleCodeChange = (value: string) => {
    const numericValue = value.replace(/\D/g, "").slice(0, 6);
    setCode(numericValue);
  };

  const handleLogout = async () => {
    triggerLogout();
    await signOut({ redirect: false });

    if (environment.keycloakIssuer) {
      const idToken = (session as { idToken?: string }).idToken ?? null;

      const logOutUrl = new URL(`${environment.keycloakIssuer}/protocol/openid-connect/logout`);

      if (environment.keycloakPostLogoutRedirectUri) {
        logOutUrl.searchParams.set("post_logout_redirect_uri", environment.keycloakPostLogoutRedirectUri);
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

  const isCodeValid = isValidCode(code);

  return (
    <Container isMobile={isMobile}>
      {session?.user && (
        <Box sx={userInfoStyle}>
          <Tooltip title={t("flashquizz.logout")}>
            <IconButton onClick={() => void handleLogout()} sx={logoutButtonStyle}>
              <PowerSettingsNewRoundedIcon />
            </IconButton>
          </Tooltip>
          <Typography sx={userNameStyle}>{session.user.name}</Typography>
        </Box>
      )}
      <Box sx={logoWrapperStyle}>
        <FlashQuizzLogo width="40%" height="40%" />
        <Typography component="h1" sx={titleStyle}>
          {METATITLE}
        </Typography>
      </Box>
      <FormWrapper isMobile={isMobile}>
        <TextField
          sx={textFieldStyle}
          color="primary"
          variant="outlined"
          label={t("flashquizz.game.players.access.code")}
          slotProps={{
            input: {
              placeholder: t("flashquizz.game.players.code.example"),
            },
            inputLabel: {
              shrink: true,
            },
          }}
          value={code}
          onKeyDown={e => {
            if (isEnterPressed(e) && isCodeValid) {
              handleCodeValidation();
            }
          }}
          onChange={e => {
            handleCodeChange(e.target.value);
          }}
        />
        <Button
          sx={buttonStyle}
          color="primary"
          onClick={handleCodeValidation}
          variant="contained"
          disabled={!isCodeValid}>
          {t("flashquizz.game.players.access")}
        </Button>
        {!isMobile && <BackgroundSlide width="40%" />}
      </FormWrapper>
    </Container>
  );
};

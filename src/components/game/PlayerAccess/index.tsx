import { Button, IconButton, Stack, TextField, Tooltip, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import PowerSettingsNewRoundedIcon from "@mui/icons-material/PowerSettingsNewRounded";
import { signOut, useSession } from "next-auth/react";
import { ChangeEvent, FC, FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";

import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { FlashquizzColor } from "@/core/style/colors";
import { isValidCode } from "@/core/utils";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { triggerLogout } from "@/utils/logoutState";

import { logoutButtonStyle, userInfoStyle } from "./style";
import { IPlayerAccessProps } from "./types";

export const PlayerAccess: FC<IPlayerAccessProps> = ({ handleValidate }) => {
  const { t } = useTranslation();
  const { data: session } = useSession();
  const environment = useEnvironment();
  const isMobile = useMediaQuery(theme => theme.breakpoints.down("tablet"));

  const [code, setCode] = useState<string>("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleValidate(code);
  };

  const handleCodeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const numericValue = event.target.value.replace(/\D/g, "");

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

  return (
    <Stack
      justifyContent="center"
      alignItems="center"
      spacing={isMobile ? 5 : 10}
      sx={{ width: isMobile ? "100%" : "60%", height: "100%", padding: 4 }}>
      {session?.user ? (
        <Stack direction="row" alignItems="center" spacing={1} sx={userInfoStyle}>
          <Tooltip title={t("flashquizz.logout")}>
            <IconButton color="primary" onClick={handleLogout} sx={logoutButtonStyle}>
              <PowerSettingsNewRoundedIcon />
            </IconButton>
          </Tooltip>
          <Typography fontSize="1rem" color="text.secondary">
            {session.user.name}
          </Typography>
        </Stack>
      ) : null}
      <Stack justifyContent="center" alignItems="center" spacing={5}>
        <FlashQuizzLogo width="6.75rem" height="auto" />
        <Typography
          component="h1"
          fontFamily="Comfortaa"
          fontSize={{ mobile: "2.5rem", tablet: "3.25rem" }}
          color={FlashquizzColor.DEFAULT}>
          {METATITLE}
        </Typography>
      </Stack>
      <Stack
        component="form"
        direction={isMobile ? "column" : "row"}
        justifyContent="center"
        alignItems="center"
        spacing={4}
        onSubmit={handleSubmit}>
        <TextField
          variant="outlined"
          color="primary"
          inputMode="numeric"
          label={t("flashquizz.game.players.access.code")}
          placeholder={t("flashquizz.game.players.code.example")}
          value={code}
          onChange={handleCodeChange}
          slotProps={{
            htmlInput: {
              pattern: "[0-9]*",
              maxLength: 6,
            },
            inputLabel: {
              shrink: true,
            },
          }}
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={!isValidCode(code)}
          sx={{ minWidth: "120px" }}>
          {t("flashquizz.game.players.access")}
        </Button>
        {!isMobile && <BackgroundSlide width="40%" />}
      </Stack>
    </Stack>
  );
};

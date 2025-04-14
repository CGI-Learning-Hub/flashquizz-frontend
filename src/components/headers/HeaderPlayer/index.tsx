import { Box, Button, Stack, Typography } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/const";
import { FlashquizzColor } from "@/core/style/colors";

import {
  buttonStyle,
  firstBoxTitleAndLogOut,
  logOutIconStyle,
  logoStyle,
  metaTitleStyle,
  pseudoNameStyle,
} from "./style";
import { HeaderPlayerProps } from "./types";

export const HeaderPlayer: FC<HeaderPlayerProps> = ({ handleLogOut, children }) => {
  const { t } = useTranslation();
  return (
    <Box display="flex" flexDirection="column" height="100%" padding="2.5%">
      <Box sx={firstBoxTitleAndLogOut}>
        <Stack sx={logoStyle}>
          <FlashQuizzLogo />
        </Stack>
        <Typography component="h1" sx={metaTitleStyle} width="100%" color={FlashquizzColor.DEFAULT}>
          {METATITLE}
        </Typography>
        <Button
          color="primary"
          onClick={handleLogOut}
          sx={buttonStyle}
          variant="text"
          startIcon={<LogoutIcon sx={logOutIconStyle} />}>
          {t("flashquizz.game.players.log.out")}
        </Button>
      </Box>
      {/*TODO conditionner l'affichage du pseudo*/}
      <Box display="flex" justifyContent="flex-end">
        <Typography component="h3" color="warning" sx={pseudoNameStyle}>
          {/*TODO color= colorPicker du pseudo*/}
          {"Pseudo Name" /*TODO ADD PSEUDO NAME*/}
        </Typography>
      </Box>
      {children}
    </Box>
  );
};

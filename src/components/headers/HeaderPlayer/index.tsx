import { Box, Button, EllipsisWithTooltip, Stack, Typography, useTheme } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";
import { ColorFormat } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { FlashquizzColor } from "@/core/style/colors";

import {
  boxTitleOrCountStyle,
  buttonStyle,
  firstBoxTitleAndLogout,
  logoStyle,
  logoutIconStyle,
  metaTitleStyle,
  pseudoNameStyle,
  titleQuizHeaderStyle,
} from "./style";
import { IHeaderPlayerProps } from "./types";

export const HeaderPlayer: FC<IHeaderPlayerProps> = ({ handleLogout, children, titleQuiz, isMobile, timer }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  return (
    <Box display="flex" flexDirection="column" height="100%" padding="2.5%">
      <Box sx={firstBoxTitleAndLogout}>
        <Box display="flex" alignItems="center" gap={1} width="200px">
          <Stack sx={logoStyle}>
            <FlashQuizzLogo width="40px" height="40px" />
          </Stack>
          {!isMobile && (
            <Typography component="h1" sx={metaTitleStyle} color={FlashquizzColor.DEFAULT}>
              {METATITLE}
            </Typography>
          )}
        </Box>

        <Box sx={boxTitleOrCountStyle}>
          {titleQuiz && !isMobile ? (
            <EllipsisWithTooltip
              tooltipProps={{ placement: "bottom", arrow: true }}
              typographyProps={titleQuizHeaderStyle}>
              {titleQuiz} {/*TODO title quiz*/}
            </EllipsisWithTooltip>
          ) : (
            !!timer &&
            isMobile && (
              <CircleTimer
                size={50}
                strokeWidth={4}
                fontSize={18}
                duration={timer} //TODO remplacer par question.time
                onComplete={() => {}}
                color={theme.palette.primary.main as ColorFormat}
              />
            )
          )}
        </Box>

        <Box width="200px" display={"flex"} justifyContent="flex-end">
          <Button
            color="primary"
            onClick={handleLogout}
            sx={buttonStyle}
            variant="text"
            startIcon={<LogoutIcon sx={logoutIconStyle} />}>
            {t("flashquizz.game.players.log.out")}
          </Button>
        </Box>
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

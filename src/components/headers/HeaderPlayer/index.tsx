import { Box, Button, EllipsisWithTooltip, Stack, Typography, useTheme } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";
import { ColorFormat } from "react-countdown-circle-timer";
import { useTranslation } from "react-i18next";

import { CircleTimer } from "@/components/CircleTimer";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { FlashquizzColor } from "@/core/style/colors";
import { useGameProvider } from "@/providers/GameProvider";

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

export const HeaderPlayer: FC<IHeaderPlayerProps> = ({ handleLogout, children, isMobile, timer }) => {
  const { t } = useTranslation();
  const { myUser, game } = useGameProvider();
  const theme = useTheme();
  return (
    <Box display="flex" flexDirection="column" height="100%" padding="2.5%">
      <Box sx={firstBoxTitleAndLogout}>
        <Box display="flex" alignItems="center" gap={1}>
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
          {game?.quizz.title && !isMobile ? (
            <EllipsisWithTooltip
              tooltipProps={{ placement: "bottom", arrow: true }}
              typographyProps={titleQuizHeaderStyle}>
              {game.quizz.title}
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

        <Box display="flex" justifyContent="flex-end">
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
      <Box display="flex" justifyContent="flex-end">
        <Typography component="h3" color={myUser?.color || "primary"} sx={pseudoNameStyle}>
          {myUser?.username}
        </Typography>
      </Box>
      {children}
    </Box>
  );
};

import { Box, Card, Stack, Typography } from "@cgi-learning-hub/ui";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import { FC, useEffect } from "react";
import { useTranslation } from "react-i18next";

import { CustomAvatar } from "@/components/CustomAvatar";
import { EYES_OPTIONS, MOUTH_OPTIONS } from "@/components/CustomAvatar/utils";
import { usernameTypographyStyle } from "@/components/Leaderboard/style";
import { LeaderboardCardProps } from "@/components/Leaderboard/types";

export const LeaderboardCard: FC<LeaderboardCardProps> = ({ ranking, showPositionChange }) => {
  const { t } = useTranslation();
  const positionChange = ranking.prevPosition - ranking.currentPosition;
  const PositionIcon = positionChange > 0 ? ArrowDropUpIcon : ArrowDropDownIcon;
  const changeColor = positionChange > 0 ? "success" : "error";
  const hasAvatar = ranking.avatarEyes !== undefined && ranking.avatarMouth !== undefined;

  useEffect(() => {
    console.log("hey", hasAvatar);
  }, [hasAvatar]);

  return (
    <Card
      component="li"
      elevation={2}
      sx={{
        display: "flex",
        flexDirection: "row",
        flexShrink: 0,
        alignItems: "center",
        padding: "0.8cqw",
        borderLeft: `0.4cqw solid ${ranking.color ?? "transparent"}`,
      }}>
      <Typography variant="body2" fontSize="1.5cqw" flex={1}>
        {`${ranking.currentPosition}.`}
      </Typography>
      {showPositionChange ? (
        <Stack direction="row" flex={1} alignItems="center">
          {ranking.currentScore > 0 && positionChange !== 0 ? (
            <>
              <PositionIcon color={changeColor} sx={{ fontSize: "2cqw" }} />
              <Typography fontSize="1.3cqw" color={changeColor}>
                {Math.abs(positionChange)}
              </Typography>
            </>
          ) : null}
        </Stack>
      ) : null}
      {hasAvatar && ranking.color && (
        <Box flexShrink={0} mr={1}>
          <CustomAvatar
            color={ranking.color}
            eyes={EYES_OPTIONS[ranking.avatarEyes!]}
            mouth={MOUTH_OPTIONS[ranking.avatarMouth!]}
            size="sm"
          />
        </Box>
      )}
      <Typography variant="body1" fontSize="1.5cqw" flex={10} sx={usernameTypographyStyle}>
        {ranking.username}
      </Typography>
      <Typography variant="body2" fontSize="1.5cqw" color="text.secondary" textAlign="end" flex={2}>
        {t("flashquizz.slide.presentation.leaderboard.score", { score: ranking.currentScore })}
      </Typography>
    </Card>
  );
};

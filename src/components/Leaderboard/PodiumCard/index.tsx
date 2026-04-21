import { Box, Card, Typography } from "@cgi-learning-hub/ui";
import { FC, useEffect } from "react";
import { useTranslation } from "react-i18next";

import { CustomAvatar } from "@/components/CustomAvatar";
import { EYES_OPTIONS, MOUTH_OPTIONS } from "@/components/CustomAvatar/utils";
import { podiumCardUsernameStyle } from "@/components/Leaderboard/style";
import { PodiumCardProps } from "@/components/Leaderboard/types";
import { CrownIcon } from "@/components/SVG/CrownIcon";

const positionSizes: Record<number, { minHeight: string; positionFontSize: string }> = {
  1: {
    minHeight: "100%",
    positionFontSize: "6.6cqw",
  },
  2: {
    minHeight: "80%",
    positionFontSize: "4.4cqw",
  },
  3: {
    minHeight: "60%",
    positionFontSize: "3.3cqw",
  },
};

export const PodiumCard: FC<PodiumCardProps> = ({ ranking }) => {
  const { t } = useTranslation();
  const { username, color = "transparent", currentScore, currentPosition, avatarEyes, avatarMouth } = ranking;
  const { minHeight, positionFontSize } = positionSizes[ranking.currentPosition];
  const hasAvatar = avatarEyes !== undefined && avatarMouth !== undefined;

  useEffect(() => {
    console.log("hey", avatarEyes);
    console.log("hoy", avatarMouth);
  }, [hasAvatar]);

  return (
    <Card
      component="li"
      elevation={2}
      sx={{
        display: "flex",
        flex: 1,
        flexDirection: "column",
        alignItems: "center",
        minHeight,
        padding: "0.8cqw 0.4cqw",
        borderLeft: `0.4cqw solid ${color}`,
      }}>
      {currentPosition === 1 ? <CrownIcon width="auto" height="1.5cqw" /> : null}
      {hasAvatar && color && (
        <Box flexShrink={0} mt={0.5} mb={-0.8}>
          <CustomAvatar color={color} eyes={EYES_OPTIONS[avatarEyes]} mouth={MOUTH_OPTIONS[avatarMouth]} size="sm" />
        </Box>
      )}
      <Typography fontSize="1.5cqw" sx={podiumCardUsernameStyle}>
        {username}
      </Typography>
      <Typography fontSize={positionFontSize} lineHeight={1}>
        {currentPosition}
      </Typography>
      <Typography variant="body2" fontSize="1.5cqw" color="text.secondary">
        {t("flashquizz.slide.presentation.leaderboard.score", { score: currentScore })}
      </Typography>
    </Card>
  );
};

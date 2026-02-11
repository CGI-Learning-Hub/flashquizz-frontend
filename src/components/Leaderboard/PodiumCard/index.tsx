import { Card, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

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
  const { username, color = "transparent", currentScore, currentPosition } = ranking;
  const { minHeight, positionFontSize } = positionSizes[ranking.currentPosition];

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
      {currentPosition === 1 ? <CrownIcon width="auto" height="2cqw" /> : null}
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

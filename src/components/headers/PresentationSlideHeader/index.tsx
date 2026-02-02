import { EllipsisWithTooltip, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { IPresentationSlideHeaderProps } from "@/components/headers/PresentationSlideHeader/types";

import { middleContentStyle } from "./style";

export const PresentationSlideHeader: FC<IPresentationSlideHeaderProps> = ({
  middleText,
  quizzTitle,
  gameMembersSize,
}) => {
  const { t } = useTranslation();
  const hasMiddleText = !!middleText;

  return (
    <Stack direction="row" justifyContent="space-between" sx={{ width: "100%", marginBottom: "2.3cqw" }}>
      <Stack direction="row" flex={hasMiddleText ? 2 : 4} alignItems="center" spacing="0.8cqw" sx={{ minWidth: 0 }}>
        <FlashQuizzLogo width="3.4cqw" />
        <EllipsisWithTooltip slotProps={{ text: { fontSize: "1.6cqw" } }}>{quizzTitle}</EllipsisWithTooltip>
      </Stack>
      {middleText ? (
        <Typography sx={middleContentStyle} fontSize="2.5cqw" color="primary">
          {middleText}
        </Typography>
      ) : null}
      <Typography fontSize="1.4cqw" color="text.secondary" textAlign="end" noWrap sx={{ flex: 2 }}>
        {t("flashquizz.game.playerCount", { count: gameMembersSize })}
      </Typography>
    </Stack>
  );
};

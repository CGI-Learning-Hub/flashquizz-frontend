import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { TopCardWrapper, topCardUsernameStyle } from "@/components/Classement/style";
import { ITopCardProps } from "@/components/Classement/types";
import { CrownIcon } from "@/components/SVG/CrownIcon";

export const TopCard: FC<ITopCardProps> = ({
  username,
  position,
  score,
  color,
  podiumIconSize,
  podiumNumberFontSize,
  podiumPadding,
  podiumTextFontSize,
  podiumBorderLeftSize,
  borderRadius,
}) => {
  const { t } = useTranslation();
  const podiumHeight = 2 * podiumTextFontSize * 1.2;
  return (
    <TopCardWrapper
      position={position}
      elevation={5}
      color={color}
      podiumPadding={podiumPadding}
      borderLeftSize={podiumBorderLeftSize}
      borderRadius={borderRadius}>
      {position === 1 && <CrownIcon width={podiumIconSize} height={podiumIconSize} />}
      <Box display="flex" flexDirection="column" justifyContent="center" height={podiumHeight} width="95%">
        <Typography fontSize={podiumTextFontSize} sx={topCardUsernameStyle}>
          {username}
        </Typography>
      </Box>
      <Typography fontSize={podiumNumberFontSize * (-0.5 * position + 2.5)} lineHeight={1}>
        {position}
      </Typography>
      <Typography fontSize={podiumTextFontSize} variant="body2" color="text.secondary">
        {t("flashquizz.slide.presentation.classement.score", { score: score })}
      </Typography>
    </TopCardWrapper>
  );
};

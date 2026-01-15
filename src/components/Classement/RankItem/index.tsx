import { Box, Typography } from "@cgi-learning-hub/ui";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import {
  RankItemWrapper,
  RankingIndicator,
  usernameStyle,
  usernameTypographyStyle,
} from "@/components/Classement/style";
import { IResultItemProps } from "@/components/Classement/types";

export const RankItem: FC<IResultItemProps> = ({
  rank,
  listItemTextFontSize,
  listItemIconSize,
  listItemPadding,
  borderLeftSize,
  borderRadius,
  isFirstRanking = false,
}) => {
  const { t } = useTranslation();
  const positionChange = rank.prevPosition - rank.currentPosition;
  const showPositionChange = rank.currentScore > 0 && !isFirstRanking && positionChange !== 0;

  return (
    <RankItemWrapper
      listItemPadding={listItemPadding}
      color={rank.color ?? "transparent"}
      borderLeftSize={borderLeftSize}
      borderRadius={borderRadius}>
      <Box display="flex" alignItems="center" width="100%">
        <Box width={listItemTextFontSize * 1.5} textAlign="left" flexShrink={0}>
          <Typography variant="body2" fontSize={listItemTextFontSize}>
            {rank.currentPosition}.
          </Typography>
        </Box>

        <Box width={listItemTextFontSize * 2.5} display="flex" alignItems="center" flexShrink={0}>
          {showPositionChange && (
            <RankingIndicator direction={positionChange > 0 ? true : false} fontSize={listItemTextFontSize}>
              {positionChange > 0 ? (
                <>
                  <ArrowDropUpIcon sx={{ width: listItemIconSize, height: listItemIconSize }} />
                  {Math.abs(positionChange)}
                </>
              ) : (
                <>
                  <ArrowDropDownIcon sx={{ width: listItemIconSize, height: listItemIconSize }} />
                  {Math.abs(positionChange)}
                </>
              )}
            </RankingIndicator>
          )}
        </Box>

        <Box sx={usernameStyle}>
          <Typography variant="body1" fontSize={listItemTextFontSize} sx={usernameTypographyStyle}>
            {rank.username}
          </Typography>
        </Box>

        <Box
          width={listItemTextFontSize * 5}
          display="flex"
          alignItems="center"
          justifyContent="flex-end"
          flexShrink={0}>
          <Typography variant="body2" fontSize={listItemTextFontSize} color="text.secondary" align="right" width="100%">
            {t("flashquizz.slide.presentation.classement.score", { score: rank.currentScore })}
          </Typography>
        </Box>
      </Box>
    </RankItemWrapper>
  );
};

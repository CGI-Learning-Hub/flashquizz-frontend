import { Card, Stack, Typography } from "@cgi-learning-hub/ui";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { usernameTypographyStyle } from "@/components/Classement/style";
import { IResultItemProps } from "@/components/Classement/types";

export const RankItem: FC<IResultItemProps> = ({ rank, showPositionChange }) => {
  const { t } = useTranslation();
  const positionChange = rank.prevPosition - rank.currentPosition;
  const PositionIcon = positionChange > 0 ? ArrowDropUpIcon : ArrowDropDownIcon;
  const changeColor = positionChange > 0 ? "success" : "error";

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
        borderLeft: `0.4cqw solid ${rank.color ?? "transparent"}`,
      }}>
      <Typography variant="body2" fontSize="1.5cqw" flex={1}>
        {`${rank.currentPosition}.`}
      </Typography>
      {showPositionChange ? (
        <Stack direction="row" flex={1} alignItems="center">
          {rank.currentScore > 0 && positionChange !== 0 ? (
            <>
              <PositionIcon color={changeColor} sx={{ fontSize: "2cqw" }} />
              <Typography fontSize="1.3cqw" color={changeColor}>
                {Math.abs(positionChange)}
              </Typography>
            </>
          ) : null}
        </Stack>
      ) : null}
      <Typography variant="body1" fontSize="1.5cqw" flex={10} sx={usernameTypographyStyle}>
        {rank.username}
      </Typography>
      <Typography variant="body2" fontSize="1.5cqw" color="text.secondary" textAlign="end" flex={2}>
        {t("flashquizz.slide.presentation.classement.score", { score: rank.currentScore })}
      </Typography>
    </Card>
  );
};

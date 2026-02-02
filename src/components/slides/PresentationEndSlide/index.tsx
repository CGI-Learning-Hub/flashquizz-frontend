import { Box, Stack, Typography } from "@cgi-learning-hub/ui";
import StarIcon from "@mui/icons-material/StarOutlined";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { RANK } from "@/core/enum/rank";

import { StyledButton } from "../Slide/style";
import { IPresentationEndSlide } from "./types";

export const PresentationEndSlide: FC<IPresentationEndSlide> = ({ showRanking, game, rankingList }) => {
  const { t } = useTranslation();

  const hasScorableQuestions = rankingList?.some(rank => rank.currentScore > 0) ?? false;

  const shouldShowRankingButton = game?.quizz.displayRanking !== RANK.NEVER && hasScorableQuestions;

  return (
    <Stack justifyContent="space-evenly" alignItems="center" height="100%">
      <Box />
      <Stack alignItems="center" spacing="1.7cqw">
        <Typography fontSize="2.3cqw">{t("flashquizz.slide.presentation.finished")}</Typography>
        {shouldShowRankingButton ? (
          <StyledButton variant="contained" color="primary" startIcon={<StarIcon />} onClick={showRanking}>
            {t("flashquizz.slide.presentation.final.ranking")}
          </StyledButton>
        ) : null}
      </Stack>
      <Typography fontSize="1cqw" color="text.secondary">
        {t("flashquizz.slide.presentation.end.stop.presentation")}
      </Typography>
    </Stack>
  );
};

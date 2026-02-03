import { Box, EllipsisWithTooltip, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { QuestionIcon } from "@/components/QuestionIcon";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { IPresentationSlideHeaderProps } from "@/components/headers/PresentationSlideHeader/types";
import { QuestionType } from "@/core/enum/questionType";
import { useGameProvider } from "@/providers/GameProvider";

import { middleContentStyle } from "./style";

export const PresentationSlideHeader: FC<IPresentationSlideHeaderProps> = ({
  leftLabel,
  showPlayerCount,
  showQuestionProgress,
  titleI18nKey,
}) => {
  const { t } = useTranslation();
  const { game, gameMembersSize, currentQuestion, maxQuestionSize } = useGameProvider();

  return (
    <Stack direction="row" justifyContent="space-between" sx={{ width: "100%", marginBottom: "2.3cqw" }}>
      <Stack flex={titleI18nKey ? 2 : 4} spacing="1.5cqw" sx={{ minWidth: 0 }}>
        <Stack direction="row" alignItems="center" spacing="0.8cqw">
          {leftLabel === "quizTitle" ? (
            <>
              <FlashQuizzLogo width="3.4cqw" />
              <EllipsisWithTooltip slotProps={{ text: { fontSize: "1.6cqw" } }}>
                {game?.quizz.title}
              </EllipsisWithTooltip>
            </>
          ) : currentQuestion ? (
            <>
              <QuestionIcon questionType={currentQuestion.type} color="secondary" sx={{ fontSize: "2.2cqw" }} />
              <Typography variant="h1" fontSize="1.7cqw" color="secondary" noWrap>
                {currentQuestion.title}
              </Typography>
            </>
          ) : null}
        </Stack>
        {showQuestionProgress && currentQuestion?.type !== QuestionType.PRESENTATION ? (
          <Typography fontSize="1.7cqw" color="text.secondary">
            {t("flashquizz.game.questionProgress", {
              current: currentQuestion?.orderNum,
              total: maxQuestionSize,
            })}
          </Typography>
        ) : null}
      </Stack>
      {titleI18nKey ? (
        <Typography sx={middleContentStyle} fontSize="2.5cqw" color="primary">
          {t(titleI18nKey)}
        </Typography>
      ) : null}
      {showPlayerCount ? (
        <Typography fontSize="1.4cqw" color="text.secondary" textAlign="end" noWrap sx={{ flex: 2 }}>
          {t("flashquizz.game.playerCount", { count: gameMembersSize })}
        </Typography>
      ) : (
        <Box sx={{ flex: 2 }} />
      )}
    </Stack>
  );
};

import { Box, EllipsisWithTooltip, Tooltip, Typography } from "@cgi-learning-hub/ui";
import CalendarIcon from "@mui/icons-material/CalendarToday";
import QuestionIcon from "@mui/icons-material/LiveHelp";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import PublicIcon from "@mui/icons-material/Public";
import { CardContent, CardMedia } from "@mui/material";
import { forwardRef } from "react";
import { useTranslation } from "react-i18next";

import { centerBoxStyle } from "@/core/style/boxStyles";
import { useQuizzSelectedProvider } from "@/providers/QuizzSelectedProvider";
import { formatDate } from "@/utils/dateUtils";

import { ImageStyle, ItemCard, PublicIconWrapper, SelectedIcon, StyledCard } from "./style";
import { QuizzCardProps } from "./types";

export const QuizzCard = forwardRef<HTMLDivElement, QuizzCardProps>(({ quizz }, ref) => {
  const { t } = useTranslation();
  const { toggleQuizzSelection, isQuizzSelected } = useQuizzSelectedProvider();
  const selected = isQuizzSelected(quizz);

  return (
    <Box ref={ref} sx={{ position: "relative" }}>
      <StyledCard selected={selected}>
        <Box sx={centerBoxStyle}>
          <CardMedia image={process.env.NEXT_PUBLIC_API_SERVER + "/files/" + quizz.image} sx={ImageStyle} />
        </Box>
        <CardContent sx={{ padding: "0 16px 16px 16px" }}>
          <EllipsisWithTooltip
            typographyProps={{ fontWeight: "700", fontSize: "1.1rem" }}
            tooltipProps={{ placement: "bottom", arrow: true }}>
            {quizz.title}
          </EllipsisWithTooltip>
          <Box sx={ItemCard}>
            <QuestionIcon color="primary" />
            <Box sx={{ marginLeft: "0.5rem", display: "flex" }}>
              <Typography color="text.secondary" sx={{ fontWeight: "bold" }}>
                {quizz?.questions ?? 0}
              </Typography>
              <Typography color="text.secondary" sx={{ marginLeft: "0.25rem" }}>
                {t("flashquizz.quizz.card.questions")}
              </Typography>
            </Box>
          </Box>
          <Box sx={ItemCard}>
            <CalendarIcon color="primary" />
            <Typography color="text.secondary" sx={{ marginLeft: "0.5rem" }}>
              {formatDate(quizz.creationDate)}
            </Typography>
          </Box>
          {quizz?.public && (
            <Tooltip title={t("flashquizz.quizz.public")} placement="top" arrow>
              <Box sx={PublicIconWrapper}>
                <PublicIcon color="primary" />
              </Box>
            </Tooltip>
          )}
        </CardContent>
        <SelectedIcon
          onClick={e => {
            e.stopPropagation();
            toggleQuizzSelection(quizz);
          }}
          className="selected-icon"
          selected={selected}>
          <MoreVertIcon />
        </SelectedIcon>
      </StyledCard>
    </Box>
  );
});

QuizzCard.displayName = "QuizzCard";

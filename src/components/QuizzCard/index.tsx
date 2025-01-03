import { Box, Card, CardContent, CardMedia, Typography } from "@mui/material"
import { forwardRef } from "react";
import { QuizzCardProps } from "./types";
import QuestionIcon from '@mui/icons-material/LiveHelp';
import CalendarIcon from '@mui/icons-material/CalendarToday';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useTranslation } from "react-i18next";
import { ImageStyle, ItemCard, SelectedIcon, StyledCard } from "./style";
import { centerBoxStyle } from "@/core/style/boxStyles";
import { formatDate } from "@/utils/dateUtils";
import { useQuizzSelectedProvider } from "@/providers/QuizzSelectedProvider";

export const QuizzCard = forwardRef<HTMLDivElement, QuizzCardProps>(
  ({ quizz }, ref) => {
    const { t } = useTranslation();
    const { toggleQuizzSelection, isQuizzSelected } = useQuizzSelectedProvider();
    const selected = isQuizzSelected(quizz)

    return (
      <Box ref={ref} sx={{ position: "relative" }}>
        <StyledCard selected={selected}>
          <Box sx={centerBoxStyle}>
            <CardMedia
              image={process.env.NEXT_PUBLIC_API_SERVER + "/files/" + quizz.image}
              sx={ImageStyle}
            />
          </Box>
          <CardContent sx={{ padding: "0 16px 16px 16px" }}>
            <Typography color="text.primary" sx={{ fontWeight: "700", fontSize: "1.1rem" }}>
              {quizz.title}
            </Typography>
            <Box sx={ItemCard}>
              <QuestionIcon color="primary"/>
              <Box sx={{ marginLeft: "0.5rem", display: "flex" }}>
                <Typography color="text.secondary" sx={{ fontWeight: "bold" }}>{quizz?.questions ?? 0}</Typography> 
                <Typography color="text.secondary" sx={{ marginLeft: "0.25rem" }}>{t("flashquizz.quizz.card.questions")}</Typography>
              </Box>
            </Box>
            <Box sx={ItemCard}>
              <CalendarIcon color="primary"/>
              <Typography color="text.secondary" sx={{ marginLeft: "0.5rem" }}>{formatDate(quizz.creationDate)}</Typography>
            </Box>
          </CardContent>
          <SelectedIcon 
            onClick={(e) => {
              e.stopPropagation();
              toggleQuizzSelection(quizz);
            }}
            className="selected-icon"
            selected={selected}
          >
            <MoreVertIcon />
          </SelectedIcon>
        </StyledCard>
      </Box>
    )
  }
)
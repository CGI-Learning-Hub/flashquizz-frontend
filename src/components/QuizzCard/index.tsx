import { Box, Card, CardContent, CardMedia, Typography } from "@mui/material"
import { forwardRef } from "react";
import { QuizzCardProps } from "./types";
import QuestionIcon from '@mui/icons-material/LiveHelp';
import CalendarIcon from '@mui/icons-material/CalendarToday';
import { useTranslation } from "react-i18next";
import { CardType, ImageStyle, ItemCard } from "./style";
import { centerBoxStyle } from "@/core/style/boxStyles";

export const QuizzCard = forwardRef<HTMLDivElement, QuizzCardProps>(
  ({ quizz }, ref) => {
    const { t } = useTranslation();

    const formattedDate = quizz?.creationDate
      ? new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(quizz.creationDate))
      : "";

    return (
      <Box ref={ref}>
        <Card sx={CardType}>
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
              <Typography color="text.secondary" sx={{ marginLeft: "0.5rem" }}>{formattedDate}</Typography>
            </Box>
          </CardContent>
        </Card>
        </Box>
    )
  }
)
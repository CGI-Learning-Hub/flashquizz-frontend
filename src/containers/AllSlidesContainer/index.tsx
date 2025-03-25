import { Box, Button, Paper } from "@cgi-learning-hub/ui";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FirstSlide } from "@/components/slides/FirstSlide";
import { Slide } from "@/components/slides/Slide";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useSlidesProvider } from "@/providers/SlidesProvider";

import { SlidePreviewItem, allSlidesContainerStyle, buttonStyle, listStyle } from "./style";
import { AllSlidesContainerProps } from "./types";

export const AllSlidesContainer: FC<AllSlidesContainerProps> = ({ quizzTitle }) => {
  const { t } = useTranslation();
  const { questions, handleCreateQuestion, addSlideButtonRef } = useSlidesProvider();
  const { currentQuestion, setCurrentQuestion, showFirstSlide, setShowFirstSlide, setCurrentQuestionFile } =
    useCurrentSlideProvider();

  return (
    <Paper sx={allSlidesContainerStyle} elevation={4}>
      <Box component="ul" sx={listStyle}>
        <Box component="li">
          <SlidePreviewItem
            elevation={3}
            role="article"
            isActive={showFirstSlide}
            aria-label={t("flashquizz.slide.first.slide")}
            onClick={() => setShowFirstSlide(true)}>
            <FirstSlide title={quizzTitle} isPreview />
          </SlidePreviewItem>
        </Box>
        {questions?.map((question, index) => (
          <Box component="li" key={question.id}>
            <SlidePreviewItem
              elevation={3}
              role="article"
              aria-label={t("flashquizz.slide.question") + " " + (index + 1)}
              onClick={() => {
                setShowFirstSlide(false);
                setCurrentQuestionFile(null);
                setCurrentQuestion(question);
              }}
              isActive={question.id === currentQuestion?.id}>
              <Slide question={question.id === currentQuestion?.id ? currentQuestion : question} />
            </SlidePreviewItem>
          </Box>
        ))}
      </Box>
      <Box ref={addSlideButtonRef}>
        <Button
          color="primary"
          onClick={() => {
            setShowFirstSlide(false);
            handleCreateQuestion();
          }}
          sx={buttonStyle}
          variant="contained"
          startIcon={<AddCircleIcon sx={{ mr: 0.5 }} />}>
          {t("flashquizz.slide.create.slide")}
        </Button>
      </Box>
    </Paper>
  );
};

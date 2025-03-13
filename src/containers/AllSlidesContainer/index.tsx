import { Box, Button, Paper } from "@cgi-learning-hub/ui";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { icon } from "@/components/slides/SlideQuestion/utils";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useSlidesProvider } from "@/providers/SlidesProvider";

import { QuestionItem, SlideIconWrapper, allSlidesContainerStyle, buttonStyle, listStyle } from "./style";

export const AllSlidesContainer: FC = () => {
  const { t } = useTranslation();
  const { questions, handleCreateQuestion, addSlideButtonRef } = useSlidesProvider();
  const { currentQuestion, setCurrentQuestion, showFirstSlide, setShowFirstSlide, setCurrentQuestionFile } =
    useCurrentSlideProvider();

  return (
    <Paper sx={allSlidesContainerStyle} elevation={4}>
      <Box component="ul" sx={listStyle}>
        <Box component="li">
          <QuestionItem
            elevation={3}
            role="article"
            isActive={showFirstSlide}
            aria-label={t("flashquizz.slide.first.slide")}
            onClick={() => setShowFirstSlide(true)}>
            FIRST SLIDE
          </QuestionItem>
        </Box>
        {questions?.map((question, index) => (
          <Box component="li" key={question.id}>
            <QuestionItem
              elevation={3}
              role="article"
              aria-label={t("flashquizz.slide.question") + " " + (index + 1)}
              onClick={() => {
                setShowFirstSlide(false);
                setCurrentQuestionFile(null);
                setCurrentQuestion(question);
              }}
              isActive={question.id === currentQuestion?.id}>
              <SlideIconWrapper>{icon(question.type)}</SlideIconWrapper>
            </QuestionItem>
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

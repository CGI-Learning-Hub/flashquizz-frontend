import { Box, Button, useMediaQuery } from "@cgi-learning-hub/ui";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import React, { FC, KeyboardEvent, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { FirstSlide } from "@/components/slides/FirstSlide";
import { Slide } from "@/components/slides/Slide";
import { EVENT_KEY } from "@/core/enum/eventKey";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/types";
import { useSlidesProvider } from "@/providers/SlidesProvider";
import { Question } from "@/types/model/Question.model";

import { AllSlidesPaper, SlidePreviewItem, buttonStyle, listStyle } from "./style";
import { AllSlidesContainerProps } from "./types";

export const AllSlidesContainer: FC<AllSlidesContainerProps> = ({ quizzTitle }) => {
  const { t } = useTranslation();
  const { questions, handleCreateQuestion, addSlideButtonRef } = useSlidesProvider();
  const { currentQuestion, setCurrentQuestion, showFirstSlide, setShowFirstSlide, setCurrentQuestionFile } =
    useCurrentSlideProvider();
  const slideItemsRef = useRef<(HTMLElement | null)[]>([]);
  const { openModal } = useModalProvider();
  const isSmallestScreen = useMediaQuery("(max-width: 950px)");

  useEffect(() => {
    slideItemsRef.current = new Array(questions.length + 1).fill(null) as (HTMLElement | null)[];
  }, [questions]);

  const handleKeyDown = (event: KeyboardEvent, question?: Question, index?: number) => {
    const totalItems = questions.length + 1;

    const currentIndex = typeof index === "number" ? index : 0;

    if (event.key === (EVENT_KEY.ENTER as string) || event.key === (EVENT_KEY.SPACE as string)) {
      event.preventDefault();
      setShowFirstSlide(currentIndex === 0);
      setCurrentQuestionFile(null);
      if (question) {
        setCurrentQuestion(question);
      }
      return;
    }

    if ((event.key === (EVENT_KEY.DELETE as string) || event.key === (EVENT_KEY.BACKSPACE as string)) && question) {
      event.preventDefault();
      setCurrentQuestion(question);
      openModal(ModalEnum.DELETE_QUESTION);
      return;
    }

    if (event.key === (EVENT_KEY.ARROW_DOWN as string) || event.key === (EVENT_KEY.ARROW_RIGHT as string)) {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % totalItems;
      if (slideItemsRef.current[nextIndex]) {
        slideItemsRef.current[nextIndex]?.focus();
      }
      return;
    }

    if (event.key === (EVENT_KEY.ARROW_UP as string) || event.key === (EVENT_KEY.ARROW_LEFT as string)) {
      event.preventDefault();
      const prevIndex = (currentIndex - 1 + totalItems) % totalItems;
      if (slideItemsRef.current[prevIndex]) {
        slideItemsRef.current[prevIndex]?.focus();
      }
      return;
    }
  };

  return (
    <AllSlidesPaper isSmallestScreen={isSmallestScreen} elevation={isSmallestScreen ? 0 : 4}>
      <Box component="ul" sx={listStyle}>
        <Box
          component="li"
          tabIndex={0}
          onKeyDown={(event: KeyboardEvent) => handleKeyDown(event, undefined, 0)}
          ref={el => {
            slideItemsRef.current[0] = el as HTMLElement;
          }}>
          <SlidePreviewItem
            elevation={3}
            role="article"
            isActive={showFirstSlide}
            aria-label={t("flashquizz.slide.first.slide")}
            onClick={() => setShowFirstSlide(true)}>
            <FirstSlide title={quizzTitle} isPreview />
          </SlidePreviewItem>
        </Box>

        {/* Questions */}
        {questions?.map((question, index) => (
          <Box
            component="li"
            key={question.id.toString()}
            tabIndex={0}
            onKeyDown={(event: KeyboardEvent) => handleKeyDown(event, question, index + 1)}
            ref={el => {
              slideItemsRef.current[index + 1] = el as HTMLElement;
            }}>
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
    </AllSlidesPaper>
  );
};

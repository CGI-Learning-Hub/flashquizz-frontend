import { Box } from "@cgi-learning-hub/ui";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FC, KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";

import { Slide } from "@/components/slides/Slide";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { SlideSizeProvider } from "@/providers/SlideSizeProvider";

import { PaperStyled } from "../slides/Slide/style";
import { SlidePreviewItem } from "./style";
import { ISortableQuestionItemProps } from "./types";

export const SortableQuestionItem: FC<ISortableQuestionItemProps> = ({
  question,
  index,
  handleSidebarClose,
  handleKeyDown,
  slideItemsRef,
}) => {
  const { t } = useTranslation();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: question.id });
  const { currentQuestion, setCurrentQuestion } = useCurrentSlideProvider();

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
    zIndex: isDragging ? 1 : 0,
  };

  const isSelected = currentQuestion?.id === question.id;

  const sortableQuestionItemRef = (el: HTMLDivElement | null) => {
    if (slideItemsRef.current) {
      slideItemsRef.current[index + 1] = el as HTMLElement;
    }
  };

  const { currentQuestionInputs } = useCurrentSlideProvider();

  return (
    <Box ref={setNodeRef} style={style} {...attributes} {...listeners} tabIndex={-1}>
      <SlidePreviewItem
        elevation={4}
        tabIndex={0}
        aria-label={`${t("flashquizz.slide.question")} ${index + 1}`}
        isActive={isSelected}
        onKeyDown={(event: KeyboardEvent) => {
          handleKeyDown(event, question, index + 1);
        }}
        ref={sortableQuestionItemRef}
        onClick={() => {
          setCurrentQuestion(question);
          handleSidebarClose?.();
        }}>
        <SlideSizeProvider id="slide-preview" isPreview>
          <PaperStyled elevation={4} padding={6}>
            <Slide
              question={question.id === currentQuestion?.id ? currentQuestion : question}
              currentQuestionInputs={currentQuestionInputs}
              isPreview
            />
          </PaperStyled>
        </SlideSizeProvider>
      </SlidePreviewItem>
    </Box>
  );
};

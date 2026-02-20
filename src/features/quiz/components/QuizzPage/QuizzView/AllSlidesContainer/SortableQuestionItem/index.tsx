import { Box } from "@cgi-learning-hub/ui";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FC, KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";

import { useCurrentSlideProvider } from "@/features/quiz/providers/CurrentSlideProvider";

import { SlidePreview } from "./SlidePreview";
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
  const { currentQuestion, currentQuestionInputs, setCurrent } = useCurrentSlideProvider();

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
          setCurrent({ question: question, inputs: null });
          handleSidebarClose?.();
        }}>
        <SlidePreview
          question={
            isSelected
              ? {
                  ...currentQuestion,
                  title: currentQuestionInputs?.title ?? currentQuestion.title,
                  questionText: currentQuestionInputs?.questionText ?? currentQuestion.questionText,
                }
              : question
          }
        />
      </SlidePreviewItem>
    </Box>
  );
};

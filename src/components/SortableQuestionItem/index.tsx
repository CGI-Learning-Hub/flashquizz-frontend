import { Box } from "@cgi-learning-hub/ui";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FC } from "react";

import { Slide } from "@/components/slides/Slide";

import { SlidePreviewItem } from "./style";
import { SortableQuestionItemProps } from "./types";

export const SortableQuestionItem: FC<SortableQuestionItemProps> = ({
  question,
  index,
  currentQuestion,
  setShowFirstSlide,
  setCurrentQuestionFile,
  setCurrentQuestion,
  t,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: question.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
    zIndex: isDragging ? 1 : 0,
  };

  return (
    <Box ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <SlidePreviewItem
        elevation={4}
        role="article"
        aria-label={t("flashquizz.slide.question") + " " + (index + 1)}
        isActive={question.id === currentQuestion?.id}
        onClick={() => {
          setShowFirstSlide(false);
          setCurrentQuestionFile(null);
          setCurrentQuestion(question);
        }}>
        <Slide question={question.id === currentQuestion?.id ? currentQuestion : question} isPreview />
      </SlidePreviewItem>
    </Box>
  );
};

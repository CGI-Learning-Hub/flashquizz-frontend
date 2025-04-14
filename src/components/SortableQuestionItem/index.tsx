import { Box } from "@cgi-learning-hub/ui";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { Slide } from "@/components/slides/Slide";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { SlidePreviewItem } from "./style";
import { SortableQuestionItemProps } from "./types";

export const SortableQuestionItem: FC<SortableQuestionItemProps> = ({ question, index }) => {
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

  return (
    <Box ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <SlidePreviewItem
        elevation={4}
        role="article"
        aria-label={t("flashquizz.slide.question") + " " + (index + 1)}
        isActive={isSelected}
        onClick={() => {
          setCurrentQuestion(question);
        }}>
        <Slide question={question} isPreview />
      </SlidePreviewItem>
    </Box>
  );
};

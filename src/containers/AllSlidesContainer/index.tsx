import { Box, Button, useMediaQuery } from "@cgi-learning-hub/ui";
import { DndContext, DragEndEvent, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { useParams } from "next/navigation";
import { FC, KeyboardEvent, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { SortableQuestionItem } from "@/components/SortableQuestionItem";
import { SlidePreviewItem } from "@/components/SortableQuestionItem/style";
import { FirstSlide } from "@/components/slides/FirstSlide";
import { FIELD_ORDER_NUM, ONE } from "@/core/const";
import { EVENT_KEY } from "@/core/enum/eventKey";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/types";
import { useSlidesProvider } from "@/providers/SlidesProvider";
import { useUpdateQuestionsOrderMutation } from "@/services/api/questions";
import { Question } from "@/types/model/Question.model";

import { AllSlidesPaper, boxNumberAndSlide, buttonStyle, listStyle, numberStyle } from "./style";
import { AllSlidesContainerProps } from "./types";

export const AllSlidesContainer: FC<AllSlidesContainerProps> = ({ quizzTitle }) => {
  const { t } = useTranslation();
  const { questions, handleCreateQuestion, setQuestions, addSlideButtonRef } = useSlidesProvider();
  const { currentQuestion, setCurrentQuestion, showFirstSlide, setShowFirstSlide, setCurrentQuestionFile } =
    useCurrentSlideProvider();
  const [oldQuestions, setOldQuestions] = useState<Question[]>(questions);
  const [updateQuestionsOrder] = useUpdateQuestionsOrderMutation();
  const params = useParams();
  const quizzId = params.quizzId as string;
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

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Distance minimale pour activer le glissement
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  if (!currentQuestion) {
    return null;
  }

  const handleDragStart = () => {
    setOldQuestions(questions);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (active.id === over?.id) return;
    const oldIndex = questions.findIndex(question => question.id === active.id);
    const newIndex = questions.findIndex(question => question.id === over?.id);
    const reorderedQuestions: Question[] = arrayMove(questions, oldIndex, newIndex);
    const updatedQuestions = reorderedQuestions.map((question, index) => ({
      ...question,
      orderNum: index + 2,
    }));
    // Envoyer la mise à jour au serveur
    const questionId = currentQuestion?.id.toString();

    const newOrder = new FormData();
    newOrder.append(FIELD_ORDER_NUM, (newIndex + 1).toString());

    try {
      setQuestions(updatedQuestions);

      await updateQuestionsOrder({ quizzId, questionId, newOrder }).unwrap();
    } catch {
      toast.error(t("flashquizz.notification.drag.and.drop.questions.list"));
      setQuestions(oldQuestions);
    }
  };

  return (
    <AllSlidesPaper isSmallestScreen={isSmallestScreen} elevation={isSmallestScreen ? 0 : 4}>
      <Box component="ul" sx={listStyle}>
        <Box
          sx={boxNumberAndSlide}
          component="li"
          tabIndex={0}
          onKeyDown={(event: KeyboardEvent) => handleKeyDown(event, undefined, 0)}
          ref={el => {
            slideItemsRef.current[0] = el as HTMLElement;
          }}>
          <Box sx={numberStyle}> {ONE}</Box>
          <SlidePreviewItem
            elevation={3}
            role="article"
            isActive={showFirstSlide}
            aria-label={t("flashquizz.slide.first.slide")}
            onClick={() => setShowFirstSlide(true)}>
            <FirstSlide title={quizzTitle} isPreview />
          </SlidePreviewItem>
        </Box>
        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          modifiers={[restrictToVerticalAxis]}>
          <SortableContext items={questions.map(q => q.id)} strategy={verticalListSortingStrategy}>
            {questions?.map((question, index) => (
              <Box
                sx={boxNumberAndSlide}
                component="li"
                key={question.id.toString()}
                tabIndex={0}
                onKeyDown={(event: KeyboardEvent) => handleKeyDown(event, question, index + 1)}
                ref={el => {
                  slideItemsRef.current[index + 1] = el as HTMLElement;
                }}>
                <Box sx={numberStyle}> {question.orderNum + 1}</Box>
                <SortableQuestionItem
                  question={question}
                  index={index}
                  currentQuestion={currentQuestion}
                  setShowFirstSlide={setShowFirstSlide}
                  setCurrentQuestionFile={setCurrentQuestionFile}
                  setCurrentQuestion={setCurrentQuestion}
                  t={t}></SortableQuestionItem>
              </Box>
            ))}
          </SortableContext>
        </DndContext>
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

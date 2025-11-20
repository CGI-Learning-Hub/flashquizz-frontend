import { Box, Button, useMediaQuery } from "@cgi-learning-hub/ui";
import { DndContext, DragEndEvent, DragStartEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { SortableContext, arrayMove, verticalListSortingStrategy } from "@dnd-kit/sortable";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { useParams } from "next/navigation";
import { FC, KeyboardEvent, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { SortableQuestionItem } from "@/components/SortableQuestionItem";
import { SlidePreviewItem } from "@/components/SortableQuestionItem/style";
import { FirstSlide } from "@/components/slides/FirstSlide";
import { ONE } from "@/core/consts/const";
import {
  isArrowDownPressed,
  isArrowLeftPressed,
  isArrowRightPressed,
  isArrowUpPressed,
  isBackspacePressed,
  isDeletePressed,
  isEnterPressed,
  isSpacePressed,
} from "@/core/utils";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/enums";
import { SlideSizeProvider } from "@/providers/SlideSizeProvider";
import { useSlidesProvider } from "@/providers/SlidesProvider";
import { useUpdateQuestionsOrderMutation } from "@/services/api/questions";
import { IQuestion } from "@/types/model/IQuestion.model";

import { AllSlidesPaper, boxNumberAndSlide, buttonStyle, listStyle, numberStyle } from "./style";
import { AllSlidesContainerProps } from "./types";

export const AllSlidesContainer: FC<AllSlidesContainerProps> = ({ quizzTitle, handleSidebarClose }) => {
  const { t } = useTranslation();
  const { questions, handleCreateQuestion, setQuestions, addSlideButtonRef } = useSlidesProvider();
  const { currentQuestion, setCurrentQuestion } = useCurrentSlideProvider();
  const [oldQuestions, setOldQuestions] = useState<IQuestion[]>(questions);
  const [updateQuestionsOrder] = useUpdateQuestionsOrderMutation();
  const params = useParams();
  const quizzId = params.quizzId as string;
  const slideItemsRef = useRef<(HTMLElement | null)[]>([]);
  const { openModal } = useModalProvider();
  const isSmallestScreen = useMediaQuery("(max-width: 950px)");

  useEffect(() => {
    slideItemsRef.current = new Array(questions.length + 1).fill(null) as (HTMLElement | null)[];
  }, [questions]);

  useEffect(() => {
    const handleGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement;

      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable) {
        return;
      }

      if (event.key === "Tab") {
        return;
      }

      const role = target.getAttribute("role");
      if (role === "radio" || role === "checkbox" || target.tagName === "BUTTON") {
        return;
      }

      const totalItems = questions.length + 1;
      let currentIndex = 0;

      if (currentQuestion) {
        const questionIndex = questions.findIndex(q => q.id === currentQuestion.id);
        if (questionIndex !== -1) {
          currentIndex = questionIndex + 1;
        }
      }

      if (isArrowDownPressed(event as unknown as KeyboardEvent)) {
        event.preventDefault();
        const nextIndex = (currentIndex + 1) % totalItems;
        if (nextIndex === 0) {
          setCurrentQuestion(null);
        } else {
          setCurrentQuestion(questions[nextIndex - 1]);
        }
        if (slideItemsRef.current[nextIndex]) {
          slideItemsRef.current[nextIndex]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        return;
      }

      if (isArrowUpPressed(event as unknown as KeyboardEvent)) {
        event.preventDefault();
        const prevIndex = (currentIndex - 1 + totalItems) % totalItems;
        if (prevIndex === 0) {
          setCurrentQuestion(null);
        } else {
          setCurrentQuestion(questions[prevIndex - 1]);
        }
        if (slideItemsRef.current[prevIndex]) {
          slideItemsRef.current[prevIndex]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        return;
      }

      if (
        (isDeletePressed(event as unknown as KeyboardEvent) || isBackspacePressed(event as unknown as KeyboardEvent)) &&
        currentQuestion
      ) {
        event.preventDefault();
        openModal(ModalEnum.DELETE_QUESTION);
        return;
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);

    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [currentQuestion, questions, openModal, setCurrentQuestion]);

  const handleKeyDown = (event: KeyboardEvent, question?: IQuestion, index?: number) => {
    const totalItems = questions.length + 1;
    const currentIndex = typeof index === "number" ? index : 0;

    if (isEnterPressed(event) || isSpacePressed(event)) {
      event.preventDefault();
      setCurrentQuestion(question ?? null);
      handleSidebarClose?.();
      return;
    }

    if ((isDeletePressed(event) || isBackspacePressed(event)) && question) {
      event.preventDefault();
      setCurrentQuestion(question);
      openModal(ModalEnum.DELETE_QUESTION);
      return;
    }

    if (isArrowDownPressed(event) || isArrowRightPressed(event)) {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % totalItems;
      if (slideItemsRef.current[nextIndex]) {
        slideItemsRef.current[nextIndex]?.focus();
        if (nextIndex === 0) {
          setCurrentQuestion(null);
        } else {
          setCurrentQuestion(questions[nextIndex - 1]);
        }
      }
      return;
    }

    if (isArrowUpPressed(event) || isArrowLeftPressed(event)) {
      event.preventDefault();
      const prevIndex = (currentIndex - 1 + totalItems) % totalItems;
      if (slideItemsRef.current[prevIndex]) {
        slideItemsRef.current[prevIndex]?.focus();
        if (prevIndex === 0) {
          setCurrentQuestion(null);
        } else {
          setCurrentQuestion(questions[prevIndex - 1]);
        }
      }
      return;
    }
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    const clickedQuestion: IQuestion | undefined = questions.find(question => question.id === event.active.id);
    if (clickedQuestion) setCurrentQuestion(clickedQuestion);
    setOldQuestions(questions);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (active.id === over?.id) return;
    const oldIndex = questions.findIndex(question => question.id === active.id);
    const newIndex = questions.findIndex(question => question.id === over?.id);
    const reorderedQuestions: IQuestion[] = arrayMove(questions, oldIndex, newIndex);
    const updatedQuestions = reorderedQuestions.map((question, index) => ({
      ...question,
      orderNum: index + 1,
    }));
    const questionId = currentQuestion?.id.toString();
    const newOrder = newIndex + 1;
    try {
      setQuestions(updatedQuestions);
      setCurrentQuestion(questions.find(q => q.id === currentQuestion?.id) ?? null);
      if (questionId) await updateQuestionsOrder({ quizzId, questionId, newOrder }).unwrap();
    } catch {
      toast.error(t("flashquizz.notification.drag.and.drop.questions.list"));
      setQuestions(oldQuestions);
    }
  };

  const sortableFirstQuestionItemRef = (el: HTMLDivElement | null) => {
    slideItemsRef.current[0] = el as HTMLElement;
  };

  return (
    <AllSlidesPaper isSmallestScreen={isSmallestScreen} elevation={isSmallestScreen ? 0 : 4}>
      <Box component="ul" sx={listStyle}>
        <Box sx={boxNumberAndSlide} component="li" tabIndex={-1}>
          <Box sx={numberStyle}> {ONE}</Box>
          <SlidePreviewItem
            elevation={4}
            tabIndex={0}
            isActive={!currentQuestion}
            ref={sortableFirstQuestionItemRef}
            aria-label={t("flashquizz.slide.first.slide")}
            onKeyDown={(event: KeyboardEvent) => {
              handleKeyDown(event, undefined, 0);
            }}
            onClick={() => {
              setCurrentQuestion(null);
              handleSidebarClose?.();
            }}>
            <SlideSizeProvider id="first-slide-preview" isPreview>
              <FirstSlide title={quizzTitle} isPreview />
            </SlideSizeProvider>
          </SlidePreviewItem>
        </Box>
        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragEnd={(event: DragEndEvent) => {
            handleDragEnd(event).catch((error: unknown) => {
              console.error("Error handling drag end:", error);
            });
          }}
          modifiers={[restrictToVerticalAxis]}>
          <SortableContext items={questions.map(q => q.id)} strategy={verticalListSortingStrategy}>
            {questions.map((question, index) => (
              <Box sx={boxNumberAndSlide} component="li" key={question.id} tabIndex={-1}>
                <Box sx={numberStyle}>{question.orderNum + 1}</Box>
                <SortableQuestionItem
                  question={question}
                  index={index}
                  handleSidebarClose={handleSidebarClose}
                  handleKeyDown={handleKeyDown}
                  slideItemsRef={slideItemsRef}
                />
              </Box>
            ))}
          </SortableContext>
        </DndContext>
      </Box>
      <Box ref={addSlideButtonRef}>
        <Button
          color="primary"
          onClick={() => {
            void handleCreateQuestion();
            handleSidebarClose?.();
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

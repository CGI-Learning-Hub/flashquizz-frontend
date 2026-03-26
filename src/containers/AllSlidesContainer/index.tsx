import { Box, Button, useMediaQuery } from "@cgi-learning-hub/ui";
import { DndContext, DragEndEvent, DragStartEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { SortableContext, arrayMove, verticalListSortingStrategy } from "@dnd-kit/sortable";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { useParams } from "next/navigation";
import { FC, KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { SortableQuestionItem } from "@/components/SortableQuestionItem";
import { SlidePreviewItem } from "@/components/SortableQuestionItem/style";
import { FirstSlidePreview } from "@/components/slides/FirstSlidePreview";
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
import { useSlidesProvider } from "@/providers/SlidesProvider";
import { useDuplicateQuestionMutation, useUpdateQuestionsOrderMutation } from "@/services/api/questions";
import { IQuestion } from "@/types/model/IQuestion.model";

import { AllSlidesPaper, boxNumberAndSlide, buttonStyle, listStyle, numberStyle } from "./style";
import { AllSlidesContainerProps } from "./types";

export const AllSlidesContainer: FC<AllSlidesContainerProps> = ({ quizzTitle, handleSidebarClose }) => {
  const { t } = useTranslation();
  const { questions, handleCreateQuestion, setQuestions, addSlideButtonRef } = useSlidesProvider();
  const { currentQuestion, setCurrentQuestion } = useCurrentSlideProvider();
  const [oldQuestions, setOldQuestions] = useState<IQuestion[]>(questions);
  const [copiedQuestion, setCopiedQuestion] = useState<IQuestion | null>(null);
  const [updateQuestionsOrder] = useUpdateQuestionsOrderMutation();
  const [duplicateQuestion] = useDuplicateQuestionMutation();
  const params = useParams();
  const quizzId = params.quizzId as string;
  const slideItemsRef = useRef<(HTMLElement | null)[]>([]);
  const { openModal } = useModalProvider();
  const isSmallScreen = useMediaQuery(theme => theme.breakpoints.down("laptop"));
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    slideItemsRef.current = new Array(questions.length + 1).fill(null) as (HTMLElement | null)[];
  }, [questions]);

  const navigateToIndex = useCallback(
    (index: number) => {
      if (index === 0) {
        setCurrentQuestion(null);
      } else {
        setCurrentQuestion(questions[index - 1]);
      }
      slideItemsRef.current[index]?.focus();
      slideItemsRef.current[index]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    },
    [questions, setCurrentQuestion],
  );

  const getCurrentIndex = useCallback(() => {
    if (!currentQuestion) return 0;
    const questionIndex = questions.findIndex(q => q.id === currentQuestion.id);
    return questionIndex !== -1 ? questionIndex + 1 : 0;
  }, [currentQuestion, questions]);

  const handleCopy = useCallback(() => {
    if (currentQuestion) {
      setCopiedQuestion(currentQuestion);
      toast.success(t("flashquizz.notification.slide.copied"));
    }
  }, [currentQuestion, t]);

  const handlePaste = useCallback(async () => {
    if (!copiedQuestion) {
      toast.info(t("flashquizz.notification.no.slide.copied"));
      return;
    }

    try {
      const insertAfterIndex = currentQuestion ? questions.findIndex(q => q.id === currentQuestion.id) : -1;

      const newQuestion = await duplicateQuestion({
        quizzId,
        questionId: copiedQuestion.id.toString(),
        insertAtIndex: insertAfterIndex + 2, // +2 car orderNum commence à 1 et on veut insérer APRÈS
      }).unwrap();

      setCurrentQuestion(newQuestion);
      toast.success(t("flashquizz.notification.slide.pasted"));
    } catch {
      toast.error(t("flashquizz.notification.slide.paste.error"));
    }
  }, [copiedQuestion, currentQuestion, questions, duplicateQuestion, quizzId, setCurrentQuestion, t]);

  const handleKeyNavigation = useCallback(
    (event: globalThis.KeyboardEvent | KeyboardEvent, fromGlobal: boolean) => {
      const target = event.target as HTMLElement;
      const isFocusedOnSlide = slideItemsRef.current.includes(target);

      if ((event.ctrlKey || event.metaKey) && event.key === "c") {
        if (isFocusedOnSlide && currentQuestion) {
          event.preventDefault();
          handleCopy();
        }
        return;
      }

      if ((event.ctrlKey || event.metaKey) && event.key === "v") {
        if (isFocusedOnSlide && copiedQuestion) {
          event.preventDefault();
          void handlePaste();
        }
        return;
      }

      if (fromGlobal) {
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
      }

      const totalItems = questions.length + 1;
      const currentIndex = getCurrentIndex();

      if (isArrowDownPressed(event as KeyboardEvent) || isArrowRightPressed(event as KeyboardEvent)) {
        event.preventDefault();
        const nextIndex = (currentIndex + 1) % totalItems;
        navigateToIndex(nextIndex);
        return;
      }

      if (isArrowUpPressed(event as KeyboardEvent) || isArrowLeftPressed(event as KeyboardEvent)) {
        event.preventDefault();
        const prevIndex = (currentIndex - 1 + totalItems) % totalItems;
        navigateToIndex(prevIndex);
        return;
      }

      if ((isDeletePressed(event as KeyboardEvent) || isBackspacePressed(event as KeyboardEvent)) && currentQuestion) {
        event.preventDefault();
        openModal(ModalEnum.DELETE_QUESTION);
        return;
      }

      if (isEnterPressed(event as KeyboardEvent) || isSpacePressed(event as KeyboardEvent)) {
        event.preventDefault();
        handleSidebarClose?.();
        return;
      }
    },
    [
      questions,
      currentQuestion,
      copiedQuestion,
      getCurrentIndex,
      navigateToIndex,
      openModal,
      handleSidebarClose,
      handleCopy,
      handlePaste,
    ],
  );

  useEffect(() => {
    const handleGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      const isInSlideContainer = containerRef.current?.contains(document.activeElement);

      if (isInSlideContainer && slideItemsRef.current.includes(document.activeElement as HTMLElement)) {
        return;
      }

      handleKeyNavigation(event, true);
    };

    window.addEventListener("keydown", handleGlobalKeyDown);

    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [handleKeyNavigation]);

  const handleKeyDown = (event: KeyboardEvent) => {
    handleKeyNavigation(event, false);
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
    <AllSlidesPaper isSmallestScreen={isSmallScreen} elevation={isSmallScreen ? 0 : 4} ref={containerRef}>
      <Box component="ul" sx={listStyle}>
        <Box sx={boxNumberAndSlide} component="li" tabIndex={-1}>
          <Box sx={numberStyle}>{ONE}</Box>
          <SlidePreviewItem
            elevation={4}
            tabIndex={0}
            isActive={!currentQuestion}
            ref={sortableFirstQuestionItemRef}
            aria-label={t("flashquizz.slide.first.slide")}
            onKeyDown={handleKeyDown}
            onClick={() => {
              setCurrentQuestion(null);
              handleSidebarClose?.();
            }}>
            <FirstSlidePreview title={quizzTitle} />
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

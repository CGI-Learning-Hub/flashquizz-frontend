/* eslint-disable @typescript-eslint/no-unnecessary-type-conversion */
import { SelectChangeEvent } from "@cgi-learning-hub/ui";
import { ChangeEvent, Dispatch, SetStateAction, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import {
  CHOICES,
  DELETE_MEDIA,
  EXISTING_MEDIA,
  FILE,
  MEDIA_FILE,
  MEDIA_TYPE,
  POLL,
  QUESTION_TEXT,
  SCOREABLE,
  TIME,
  TITLE,
  TYPE,
} from "@/core/consts/const";
import {
  initialBooleanQuestion,
  initialMultipleQuestion,
  initialPresentationQuestion,
  initialUniqueQuestion,
} from "@/core/consts/initialQuestions";
import { QuestionType } from "@/core/enum/questionType";
import { useDefaultChoices } from "@/core/hooks/useDefaultChoices";
import { useCreateChoiceMutation, useDeleteChoiceMutation, useUpdateChoiceMutation } from "@/services/api/choices";
import { ICreateChoicePayload } from "@/services/api/choices/types";
import { useUpdateQuestionMutation } from "@/services/api/questions";
import { IQuestion } from "@/types/model/IQuestion.model";

import { IQuestionInputs } from "../types";

export const useInputsQuestion = (currentQuestion: IQuestion | null, quizzId: string) => {
  const { t } = useTranslation();
  const [updateQuestion] = useUpdateQuestionMutation();
  const [createNewChoice] = useCreateChoiceMutation();
  const [updateChoice] = useUpdateChoiceMutation();
  const [deleteChoice] = useDeleteChoiceMutation();
  const { defaultMultipleChoices, defaultBooleanChoices, defaultUniqueChoices, defaultPresentationChoices } =
    useDefaultChoices();

  const updateQuestionField = (body: FormData) => {
    void updateQuestion({
      body,
      quizzId,
      questionId: currentQuestion?.id.toString() ?? "",
    })
      .unwrap()
      .catch((error: unknown) => {
        console.error("An error occurred while updating the question: ", error);
        toast.error(t("flashquizz.notification.drop.file.question"));
      });
  };

  const [currentQuestionInputs, setCurrentQuestionInputs] = useState<IQuestionInputs | null>(null);
  const [booleanQuestionInputs, setBooleanQuestionInputs] = useState<IQuestionInputs | null>(null);
  const [uniqueQuestionInputs, setUniqueQuestionInputs] = useState<IQuestionInputs | null>(null);
  const [multipleQuestionInputs, setMultipleQuestionInputs] = useState<IQuestionInputs | null>(null);
  const [presentationQuestionInputs, setPresentationQuestionInputs] = useState<IQuestionInputs | null>(null);

  const [currentNewChoiceTitle, setCurrentNewChoiceTitle] = useState<string>("");

  const getQuestionInputs = (questionType: QuestionType) => {
    switch (questionType) {
      case QuestionType.BOOLEAN:
        return booleanQuestionInputs;
      case QuestionType.UNIQUE:
        return uniqueQuestionInputs;
      case QuestionType.MULTIPLE:
        return multipleQuestionInputs;
      case QuestionType.PRESENTATION:
        return presentationQuestionInputs;
      default:
        return null;
    }
  };

  const handleChange = <K extends keyof IQuestionInputs>(
    field: K,
    value: IQuestionInputs[K],
    setState: Dispatch<SetStateAction<IQuestionInputs | null>>,
  ) => {
    setState(prevState => {
      if (!prevState) return null;
      return {
        ...prevState,
        [field]: value,
      };
    });
  };

  const setBooleanQuestionInputsField = (
    field: keyof IQuestionInputs,
    value: IQuestionInputs[keyof IQuestionInputs],
  ) => {
    handleChange(field, value, setBooleanQuestionInputs);
  };
  const setUniqueQuestionInputsField = (
    field: keyof IQuestionInputs,
    value: IQuestionInputs[keyof IQuestionInputs],
  ) => {
    handleChange(field, value, setUniqueQuestionInputs);
  };
  const setMultipleQuestionInputsField = (
    field: keyof IQuestionInputs,
    value: IQuestionInputs[keyof IQuestionInputs],
  ) => {
    handleChange(field, value, setMultipleQuestionInputs);
  };
  const setPresentationQuestionInputsField = (
    field: keyof IQuestionInputs,
    value: IQuestionInputs[keyof IQuestionInputs],
  ) => {
    handleChange(field, value, setPresentationQuestionInputs);
  };

  const handleQuestionTypeChange = (questionType: QuestionType) => {
    if (!currentQuestion) return;
    const formData = new FormData();
    formData.append(TYPE, questionType);
    const newQuestionInputs = getQuestionInputs(questionType);
    formData.append(CHOICES, JSON.stringify({ choices: newQuestionInputs?.choices }));
    formData.append(QUESTION_TEXT, newQuestionInputs?.questionText ?? "");
    if (newQuestionInputs?.file) formData.append(MEDIA_FILE, newQuestionInputs.file);
    else if (newQuestionInputs?.mediaFile && newQuestionInputs.completeMediaType) {
      formData.append(EXISTING_MEDIA, newQuestionInputs.mediaFile);
      formData.append(MEDIA_TYPE, newQuestionInputs.completeMediaType);
    } else formData.append(DELETE_MEDIA, true.toString());
    updateQuestionField(formData);
  };

  const handleTitleChange = (value: string) => {
    if (!currentQuestion) return;
    setBooleanQuestionInputsField(TITLE, value);
    setUniqueQuestionInputsField(TITLE, value);
    setMultipleQuestionInputsField(TITLE, value);
    setPresentationQuestionInputsField(TITLE, value);
  };

  const handleTitleBlur = () => {
    if (!currentQuestionInputs) return;
    const formData = new FormData();
    formData.append(TITLE, currentQuestionInputs.title);
    updateQuestionField(formData);
  };

  const handleQuestionTextChange = (value: string) => {
    if (!currentQuestion) return;
    if (currentQuestion.type === QuestionType.PRESENTATION) {
      setPresentationQuestionInputsField(QUESTION_TEXT, value);
      return;
    }

    setBooleanQuestionInputsField(QUESTION_TEXT, value);
    setUniqueQuestionInputsField(QUESTION_TEXT, value);
    setMultipleQuestionInputsField(QUESTION_TEXT, value);
  };

  const handleDeleteQuestionText = () => {
    if (!currentQuestion) return;
    setPresentationQuestionInputsField(QUESTION_TEXT, "");
    const formData = new FormData();
    formData.append(QUESTION_TEXT, "");
    updateQuestionField(formData);
  };

  const handleQuestionTextBlur = () => {
    if (!currentQuestionInputs) return;
    const formData = new FormData();
    formData.append(QUESTION_TEXT, currentQuestionInputs.questionText);
    updateQuestionField(formData);
  };

  const handleTimeChange = (e: SelectChangeEvent<number>) => {
    const { value } = e.target;
    if (!currentQuestion) return;
    setBooleanQuestionInputsField(TIME, Number(value));
    setUniqueQuestionInputsField(TIME, Number(value));
    setMultipleQuestionInputsField(TIME, Number(value));
    setPresentationQuestionInputsField(TIME, Number(value));
    const formData = new FormData();
    formData.append(TIME, value.toString());
    updateQuestionField(formData);
  };

  const handlePointsChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { checked } = e.target;
    if (!currentQuestion) return;
    setBooleanQuestionInputsField(SCOREABLE, checked);
    setUniqueQuestionInputsField(SCOREABLE, checked);
    setMultipleQuestionInputsField(SCOREABLE, checked);
    setPresentationQuestionInputsField(SCOREABLE, checked);
    const formData = new FormData();
    formData.append(SCOREABLE, String(checked));
    updateQuestionField(formData);
  };

  const handlePollChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { checked } = e.target;
    if (!currentQuestion) return;
    setBooleanQuestionInputsField(POLL, checked);
    setUniqueQuestionInputsField(POLL, checked);
    setMultipleQuestionInputsField(POLL, checked);
    setPresentationQuestionInputsField(POLL, checked);
    const formData = new FormData();
    formData.append(POLL, String(checked));
    updateQuestionField(formData);

    if (checked) {
      currentQuestion.choices.forEach(choice => {
        if (choice.isCorrect) {
          handleUpdateChoice(choice.id, choice.title, false);
        }
      });
    } else {
      if (currentQuestion.choices[0]) {
        handleUpdateChoice(currentQuestion.choices[0].id, currentQuestion.choices[0].title, true);
      }
    }
  };

  const handleFileChange = (file: File | null) => {
    if (!currentQuestion) return;
    if (currentQuestion.type === QuestionType.PRESENTATION) {
      setPresentationQuestionInputsField(FILE, file);
    } else {
      setBooleanQuestionInputsField(FILE, file);
      setUniqueQuestionInputsField(FILE, file);
      setMultipleQuestionInputsField(FILE, file);
    }
    const formData = new FormData();
    if (file) {
      formData.append(MEDIA_FILE, file);
    } else {
      formData.append(DELETE_MEDIA, true.toString());
    }
    updateQuestionField(formData);
  };

  const handleNewChoiceTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setCurrentNewChoiceTitle(value);
  };

  const handleCreateChoice = () => {
    if (!currentQuestion || !currentNewChoiceTitle) return;
    const createChoicePayload: ICreateChoicePayload = {
      quizzId,
      questionId: currentQuestion.id,
      body: {
        title: currentNewChoiceTitle,
        isCorrect: false,
      },
    };
    void createNewChoice(createChoicePayload)
      .unwrap()
      .then(() => {
        setCurrentNewChoiceTitle("");
      })
      .catch((error: unknown) => {
        console.error("An error occurred while updating the question: ", error);
        toast.error(t("flashquizz.notification.drop.file.question"));
      });
  };

  const handleDeleteChoice = (choiceId: number) => {
    if (!currentQuestion) return;
    const deleteChoicePayload = {
      quizzId,
      questionId: currentQuestion.id,
      choiceId: choiceId,
    };
    void deleteChoice(deleteChoicePayload)
      .unwrap()
      .catch((error: unknown) => {
        console.error("An error occurred while deleting the choice: ", error);
        toast.error(t("flashquizz.notification.drop.file.question"));
      });
  };

  const handleUpdateChoice = (choiceId: number, title: string, isCorrect: boolean) => {
    if (!currentQuestion) return;
    const updateChoicePayload = {
      quizzId,
      questionId: currentQuestion.id,
      choiceId: choiceId,
      body: {
        title: title,
        isCorrect: isCorrect,
      },
    };
    void updateChoice(updateChoicePayload)
      .unwrap()
      .catch((error: unknown) => {
        console.error("An error occurred while updating the choice: ", error);
        toast.error(t("flashquizz.notification.drop.file.question"));
      });
  };

  useEffect(() => {
    if (!currentQuestion) return;
    switch (currentQuestion.type) {
      case QuestionType.BOOLEAN:
        setBooleanQuestionInputsField(CHOICES, currentQuestion.choices);
        setBooleanQuestionInputsField(MEDIA_FILE, currentQuestion.mediaFile);
        return;
      case QuestionType.UNIQUE:
        setUniqueQuestionInputsField(CHOICES, currentQuestion.choices);
        setMultipleQuestionInputsField(CHOICES, currentQuestion.choices);
        setUniqueQuestionInputsField(MEDIA_FILE, currentQuestion.mediaFile);
        return;
      case QuestionType.MULTIPLE: {
        setMultipleQuestionInputsField(CHOICES, currentQuestion.choices);
        const newChoices = currentQuestion.choices.map((choice, index) => {
          // when change multiple to unique, only the first choice is correct
          if (index === 0) return { ...choice, isCorrect: true };
          return { ...choice, isCorrect: false };
        });
        setUniqueQuestionInputsField(CHOICES, newChoices);
        setMultipleQuestionInputsField(MEDIA_FILE, currentQuestion.mediaFile);
        return;
      }
      case QuestionType.PRESENTATION:
        setPresentationQuestionInputsField(CHOICES, currentQuestion.choices);
        setPresentationQuestionInputsField(MEDIA_FILE, currentQuestion.mediaFile);
        return;
      default:
        return;
    }
  }, [currentQuestion]);

  useEffect(() => {
    if (!currentQuestion) return;
    if (!multipleQuestionInputs || multipleQuestionInputs.id !== currentQuestion.id)
      setMultipleQuestionInputs(initialMultipleQuestion(currentQuestion, defaultMultipleChoices));
    if (!uniqueQuestionInputs || uniqueQuestionInputs.id !== currentQuestion.id)
      setUniqueQuestionInputs(initialUniqueQuestion(currentQuestion, defaultUniqueChoices));
    if (!booleanQuestionInputs || booleanQuestionInputs.id !== currentQuestion.id)
      setBooleanQuestionInputs(initialBooleanQuestion(currentQuestion, defaultBooleanChoices));
    if (!presentationQuestionInputs || presentationQuestionInputs.id !== currentQuestion.id)
      setPresentationQuestionInputs(initialPresentationQuestion(currentQuestion, defaultPresentationChoices));
    setCurrentQuestionInputs(getQuestionInputs(currentQuestion.type));
  }, [
    currentQuestion,
    booleanQuestionInputs,
    uniqueQuestionInputs,
    multipleQuestionInputs,
    presentationQuestionInputs,
  ]);

  return {
    currentQuestionInputs,
    currentNewChoiceTitle,
    handleQuestionTypeChange,
    handleTitleChange,
    handleTitleBlur,
    handleQuestionTextChange,
    handleDeleteQuestionText,
    handleQuestionTextBlur,
    handleTimeChange,
    handlePointsChange,
    handlePollChange,
    handleFileChange,
    handleNewChoiceTitleChange,
    handleCreateChoice,
    handleDeleteChoice,
    handleUpdateChoice,
  };
};

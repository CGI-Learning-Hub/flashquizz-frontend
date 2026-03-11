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
import { useUpdateAllChoicesMutation } from "@/services/api/choices";
import { useUpdateQuestionMutation } from "@/services/api/questions";
import { IChoice } from "@/types/model/IChoice.model";

import { ICurrent, IQuestionInputs } from "../types";

const ACCEPTED_MIME_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp", "audio/mpeg", "video/mp4"];

export const useInputsQuestion = (
  current: ICurrent,
  quizzId: string,
  setCurrentQuestionInputs: (inputs: IQuestionInputs | null) => void,
) => {
  const { t } = useTranslation();
  const [updateQuestion] = useUpdateQuestionMutation();
  const [updateAllChoices] = useUpdateAllChoicesMutation();
  const { defaultMultipleChoices, defaultBooleanChoices, defaultUniqueChoices, defaultPresentationChoices } =
    useDefaultChoices();

  const updateQuestionField = (body: FormData) => {
    void updateQuestion({
      body,
      quizzId,
      questionId: current.question?.id.toString() ?? "",
    })
      .unwrap()
      .catch((error: unknown) => {
        console.error("An error occurred while updating the question: ", error);
        toast.error(t("flashquizz.notification.drop.file.question"));
      });
  };

  const updateChoices = (choices: IChoice[]) => {
    if (!current.question) return;

    const body = choices.map(choice => ({
      title: choice.title,
      isCorrect: choice.isCorrect,
    }));

    void updateAllChoices({
      quizzId,
      questionId: current.question.id,
      body,
    })
      .unwrap()
      .catch((error: unknown) => {
        console.error("An error occurred while updating choices: ", error);
        toast.error(t("flashquizz.notification.error.update.choices"));
      });
  };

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
    if (!current.question) return;
    const formData = new FormData();
    formData.append(TYPE, questionType);
    const newQuestionInputs = getQuestionInputs(questionType);
    if (newQuestionInputs?.file) formData.append(MEDIA_FILE, newQuestionInputs.file);
    else if (newQuestionInputs?.mediaFile && newQuestionInputs.completeMediaType) {
      formData.append(EXISTING_MEDIA, newQuestionInputs.mediaFile);
      formData.append(MEDIA_TYPE, newQuestionInputs.completeMediaType);
    } else formData.append(DELETE_MEDIA, true.toString());

    updateQuestionField(formData);

    if (newQuestionInputs?.choices) {
      updateChoices(newQuestionInputs.choices);
    }
  };

  const handleTitleChange = (value: string) => {
    if (!current.question) return;
    setBooleanQuestionInputsField(TITLE, value);
    setUniqueQuestionInputsField(TITLE, value);
    setMultipleQuestionInputsField(TITLE, value);
    setPresentationQuestionInputsField(TITLE, value);
  };

  const handleTitleBlur = () => {
    if (!current.inputs) return;
    const formData = new FormData();
    formData.append(TITLE, current.inputs.title);
    updateQuestionField(formData);
  };

  const handleQuestionTextChange = (value: string) => {
    if (!current.question) return;
    if (current.question.type === QuestionType.PRESENTATION) {
      setPresentationQuestionInputsField(QUESTION_TEXT, value);
      return;
    }

    setBooleanQuestionInputsField(QUESTION_TEXT, value);
    setUniqueQuestionInputsField(QUESTION_TEXT, value);
    setMultipleQuestionInputsField(QUESTION_TEXT, value);
  };

  const handleDeleteQuestionText = () => {
    if (!current.question) return;
    setPresentationQuestionInputsField(QUESTION_TEXT, "");
    const formData = new FormData();
    formData.append(QUESTION_TEXT, "");
    updateQuestionField(formData);
  };

  const handleQuestionTextBlur = () => {
    if (!current.inputs) return;
    const formData = new FormData();
    formData.append(QUESTION_TEXT, current.inputs.questionText);
    updateQuestionField(formData);
  };

  const handleTimeChange = (e: SelectChangeEvent<number>) => {
    const { value } = e.target;
    if (!current.question) return;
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
    if (!current.question) return;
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
    if (!current.question) return;

    setBooleanQuestionInputsField(POLL, checked);
    setUniqueQuestionInputsField(POLL, checked);
    setMultipleQuestionInputsField(POLL, checked);
    setPresentationQuestionInputsField(POLL, checked);

    const formData = new FormData();
    formData.append(POLL, String(checked));
    updateQuestionField(formData);
  };

  const handleFileChange = (file: File | null) => {
    if (!current.question) return;
    if (current.question.type === QuestionType.PRESENTATION) {
      setPresentationQuestionInputsField(FILE, file);
    } else {
      setBooleanQuestionInputsField(FILE, file);
      setUniqueQuestionInputsField(FILE, file);
      setMultipleQuestionInputsField(FILE, file);
    }
    const formData = new FormData();
    if (file) {
      if (file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg")) {
        toast.error(t("flashquizz.notification.upload.invalid.type.error"));
        return;
      }
      if (!ACCEPTED_MIME_TYPES.includes(file.type)) {
        toast.error(t("flashquizz.notification.upload.invalid.type.error"));
        return;
      }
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
    if (!current.question || !currentNewChoiceTitle) return;

    const newChoices = [
      ...current.question.choices,
      {
        id: Date.now(),
        title: currentNewChoiceTitle,
        isCorrect: false,
      } as IChoice,
    ];

    updateChoices(newChoices);
    setCurrentNewChoiceTitle("");
  };

  const handleDeleteChoice = (choiceId: number) => {
    if (!current.question) return;

    const newChoices = current.question.choices.filter(choice => choice.id !== choiceId);
    updateChoices(newChoices);
  };

  const handleUpdateChoice = (choiceId: number, title: string, isCorrect: boolean) => {
    if (!current.question) return;

    const newChoices = current.question.choices.map(choice =>
      choice.id === choiceId ? { ...choice, title, isCorrect } : choice,
    );

    updateChoices(newChoices);
  };

  useEffect(() => {
    if (!current.question) return;
    switch (current.question.type) {
      case QuestionType.BOOLEAN:
        setBooleanQuestionInputsField(CHOICES, current.question.choices);
        setBooleanQuestionInputsField(MEDIA_FILE, current.question.mediaFile);
        return;
      case QuestionType.UNIQUE:
        setUniqueQuestionInputsField(CHOICES, current.question.choices);
        setMultipleQuestionInputsField(CHOICES, current.question.choices);
        setUniqueQuestionInputsField(MEDIA_FILE, current.question.mediaFile);
        return;
      case QuestionType.MULTIPLE: {
        setMultipleQuestionInputsField(CHOICES, current.question.choices);
        const newChoices = current.question.choices.map((choice, index) => {
          if (index === 0) return { ...choice, isCorrect: true };
          return { ...choice, isCorrect: false };
        });
        setUniqueQuestionInputsField(CHOICES, newChoices);
        setMultipleQuestionInputsField(MEDIA_FILE, current.question.mediaFile);
        return;
      }
      case QuestionType.PRESENTATION:
        setPresentationQuestionInputsField(CHOICES, current.question.choices);
        setPresentationQuestionInputsField(MEDIA_FILE, current.question.mediaFile);
        return;
      default:
        return;
    }
  }, [current]);

  useEffect(() => {
    if (!current.question) return;
    if (!multipleQuestionInputs || multipleQuestionInputs.id !== current.question.id)
      setMultipleQuestionInputs(initialMultipleQuestion(current.question, defaultMultipleChoices));
    if (!uniqueQuestionInputs || uniqueQuestionInputs.id !== current.question.id)
      setUniqueQuestionInputs(initialUniqueQuestion(current.question, defaultUniqueChoices));
    if (!booleanQuestionInputs || booleanQuestionInputs.id !== current.question.id)
      setBooleanQuestionInputs(initialBooleanQuestion(current.question, defaultBooleanChoices));
    if (!presentationQuestionInputs || presentationQuestionInputs.id !== current.question.id)
      setPresentationQuestionInputs(initialPresentationQuestion(current.question, defaultPresentationChoices));
    setCurrentQuestionInputs(getQuestionInputs(current.question.type));
  }, [
    current.question,
    booleanQuestionInputs,
    uniqueQuestionInputs,
    multipleQuestionInputs,
    presentationQuestionInputs,
  ]);

  return {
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

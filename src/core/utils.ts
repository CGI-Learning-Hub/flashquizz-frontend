import { IChoice } from "@/types/model/IChoice.model";
import { IQuestion } from "@/types/model/IQuestion.model";

import {
  BASE_URL,
  DEFAULT_POLL,
  DEFAULT_QUESTION_TEXT,
  DEFAULT_SCOREABLE,
  DEFAULT_TIME,
  DEFAULT_TITLE,
  MAX_CHARACTERS_PER_LINE,
  MAX_LINES_QUESTION_TEXT,
} from "./consts/const";
import { EventKey } from "./enum/eventKey";
import { QuestionType } from "./enum/questionType";

export const fileUrl = (fileName: string | null) => {
  if (!fileName) return undefined;
  return (BASE_URL ?? "") + "/files/" + fileName;
};

export const isEnterPressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.ENTER as string);
};

export const isSpacePressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.SPACE as string);
};

export const isArrowDownPressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.ARROW_DOWN as string);
};

export const isArrowUpPressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.ARROW_UP as string);
};

export const isArrowLeftPressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.ARROW_LEFT as string);
};

export const isArrowRightPressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.ARROW_RIGHT as string);
};

export const isBackspacePressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.BACKSPACE as string);
};

export const isDeletePressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.DELETE as string);
};

export const isInitialQuestion = (
  question: IQuestion,
  defaultMultipleChoices: IChoice[],
  defaultBooleanChoices: IChoice[],
  defaultUniqueChoices: IChoice[],
  defaultPresentationChoices: IChoice[],
) => {
  switch (question.type) {
    case QuestionType.MULTIPLE:
      if (
        question.choices.length !== 2 ||
        question.choices[0].title !== defaultMultipleChoices[0].title ||
        question.choices[0].isCorrect !== defaultMultipleChoices[0].isCorrect ||
        question.choices[1].title !== defaultMultipleChoices[1].title ||
        question.choices[1].isCorrect !== defaultMultipleChoices[1].isCorrect
      )
        return false;
      break;
    case QuestionType.UNIQUE:
      if (
        question.choices.length !== 2 ||
        question.choices[0].title !== defaultUniqueChoices[0].title ||
        question.choices[0].isCorrect !== defaultUniqueChoices[0].isCorrect ||
        question.choices[1].title !== defaultUniqueChoices[1].title ||
        question.choices[1].isCorrect !== defaultUniqueChoices[1].isCorrect
      )
        return false;
      break;
    case QuestionType.BOOLEAN:
      if (
        question.choices.length !== 2 ||
        question.choices[0].title !== defaultBooleanChoices[0].title ||
        question.choices[0].isCorrect !== defaultBooleanChoices[0].isCorrect ||
        question.choices[1].title !== defaultBooleanChoices[1].title ||
        question.choices[1].isCorrect !== defaultBooleanChoices[1].isCorrect
      )
        return false;
      break;
    case QuestionType.PRESENTATION:
      if (question.choices !== defaultPresentationChoices) return false;
      break;
    default:
      return false;
  }

  return (
    question.title === DEFAULT_TITLE &&
    question.time === DEFAULT_TIME &&
    question.poll === DEFAULT_POLL &&
    question.scoreable === DEFAULT_SCOREABLE &&
    question.questionText === DEFAULT_QUESTION_TEXT &&
    !question.mediaFile
  );
};

export const transformQuestionText = (text: string) => {
  const lines = text.split("\n");
  const nbLines = lines.length;
  const maxCharacters = lines.reduce((max, line) => Math.max(max, line.length), 0);

  if (nbLines >= MAX_LINES_QUESTION_TEXT) {
    return lines
      .map(line => line.slice(0, MAX_CHARACTERS_PER_LINE))
      .slice(0, MAX_LINES_QUESTION_TEXT)
      .join("\n");
  }

  if (maxCharacters > MAX_CHARACTERS_PER_LINE) {
    const regex = new RegExp(`.{1,${MAX_CHARACTERS_PER_LINE}}`, "g");
    return lines.map(line => line.match(regex)?.join("\n")).join("\n");
  }

  return text;
};

export const isValidCode = (code: string): boolean => {
  return code.length === 6 && /^\d{6}$/.test(code);
};

export const seededRandom = (seed: string | number) => {
  const seedStr = seed.toString();
  let hash = Array.from(seedStr).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return () => {
    hash = (hash * 1664525 + 1013904223) & 0xffffffff;
    return (hash >>> 0) / 0xffffffff;
  };
};

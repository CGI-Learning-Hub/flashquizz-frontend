import { KeyboardEvent, RefObject } from "react";

import { Question } from "@/types/model/Question.model";

export interface SortableQuestionItemProps {
  question: Question;
  index: number;
  handleSidebarClose?: () => void;
  handleKeyDown: (event: KeyboardEvent, question?: Question, index?: number) => void;
  slideItemsRef: RefObject<(HTMLElement | null)[]>;
}

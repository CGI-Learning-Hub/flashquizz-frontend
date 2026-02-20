import { KeyboardEvent, RefObject } from "react";

import { IQuestion } from "@/shared/types/model/IQuestion.model";

export interface ISortableQuestionItemProps {
  question: IQuestion;
  index: number;
  handleSidebarClose?: () => void;
  handleKeyDown: (event: KeyboardEvent, question?: IQuestion, index?: number) => void;
  slideItemsRef: RefObject<(HTMLElement | null)[]>;
}

export interface ISlidePreviewItemProps {
  isActive: boolean;
}

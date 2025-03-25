import { Box } from "@cgi-learning-hub/ui";

import { QUESTION_TYPE } from "@/core/enum/questionType";

import { BooleanChoice } from "../choices/BooleanChoice";
import { MultipleChoice } from "../choices/MultipleChoice";
import { UniqueChoice } from "../choices/UniqueChoice";

export const questionType = (questionType: QUESTION_TYPE) => {
  switch (questionType) {
    case QUESTION_TYPE.MULTIPLE:
      return <MultipleChoice />;
    case QUESTION_TYPE.UNIQUE:
      return <UniqueChoice />;
    case QUESTION_TYPE.BOOLEAN:
      return <BooleanChoice />;
    default:
      return <Box />;
  }
};

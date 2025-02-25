import { SlideQuestion } from "@/components/slides/SlideQuestion";
import { QUESTION_TYPE } from "@/core/enum/questionType";

export const SlideContainer = () => {
  return <SlideQuestion questionType={QUESTION_TYPE.UNIQUE} />;
};

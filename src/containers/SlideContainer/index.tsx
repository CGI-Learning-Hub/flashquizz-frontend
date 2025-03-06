import { FirstSlide } from "@/components/slides/FirstSlide";
import { SlidePresentation } from "@/components/slides/SlidePresentation";
import { SlideQuestion } from "@/components/slides/SlideQuestion";
import { QUESTION_TYPE } from "@/core/enum/questionType";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

export const SlideContainer = () => {
  const { currentQuestion, showFirstSlide } = useCurrentSlideProvider();

  if (showFirstSlide) {
    return <FirstSlide />;
  }

  switch (currentQuestion?.type) {
    case QUESTION_TYPE.PRESENTATION:
      return <SlidePresentation />;
    default:
      return <SlideQuestion />;
  }
};

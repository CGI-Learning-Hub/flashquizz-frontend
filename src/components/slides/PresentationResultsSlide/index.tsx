import { Box, Button, Typography } from "@cgi-learning-hub/ui";
import StarIcon from "@mui/icons-material/Star";
import { FC, useRef } from "react";
import { useTranslation } from "react-i18next";

import { QuestionIcon } from "@/components/QuestionIcon";
import { ResultsGraph } from "@/components/ResultsGraph";
import { IResultOption } from "@/components/ResultsGraph/types";
import { useTransformedSizes } from "@/components/slides/PresentationResultsSlide/useTransformedSizes";
import { PresentationSlide } from "@/components/slides/PresentationSlide";

import { QuestionIconContainer, slideContentBoxStyle } from "../Slide/style";
import {
  ScaledButtonContainer,
  slideHeaderBoxStyle,
  slideHeaderPlayerStyle,
  slideHeaderTitleStyle,
  slideResponsesCountStyle,
  slideResultsGraphContainerStyle,
} from "./style";
import { IPresentationResultsSlideProps } from "./types";

// Exemple de données pour le graphique
// ! TODO: changer en fonction de la question
const sampleDataList: IResultOption[] = [
  { id: 1, label: "Direction générale de l'aviation et de la marine nationale", count: 7 },
  { id: 2, label: "Délégation Agriculture", count: 2 },
  { id: 3, label: "Direction administration", count: 5 },
  { id: 4, label: "Délégation du Gaz", count: 18 },
  { id: 5, label: "Direction aviation", count: 2 },
  { id: 6, label: "Direction publique", count: 4 },
  { id: 7, label: "Forces de protection", count: 2 },
  { id: 8, label: "Fonction publique", count: 8 },
];

export const PresentationResultsSlide: FC<IPresentationResultsSlideProps> = ({ question }) => {
  const { t } = useTranslation();
  const parentSlideRef = useRef<HTMLDivElement>(null);
  const {
    questionIconSize,
    textFontSize,
    slideMinPadding,
    titleFontSize,
    headerTextFontSize,
    scale,
    graphLabelFontSize,
    graphValuesFontSize,
    graphPaddingBottom,
    graphIconSize,
    graphDividerWidth,
    graphDividerMargin,
  } = useTransformedSizes(parentSlideRef);

  return (
    <PresentationSlide ref={parentSlideRef} header={false}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        width="100%"
        height="auto"
        sx={{ overflow: "hidden" }}>
        <Box sx={slideHeaderBoxStyle}>
          <QuestionIconContainer iconSize={questionIconSize} sx={{ flexShrink: 0 }}>
            <QuestionIcon width="100%" height="100%" questionType={question.type} color="secondary" />
          </QuestionIconContainer>
          <Typography variant="h1" fontSize={titleFontSize} color="secondary" sx={slideHeaderTitleStyle} noWrap>
            {question.title.slice(0, 60)}
          </Typography>
        </Box>
        <Box sx={slideHeaderPlayerStyle}>
          <Typography fontSize={headerTextFontSize} color="text.secondary" noWrap>
            {`${t("flashquizz.game.players")} : ${Math.floor(Math.random() * 30) + 1}`}
          </Typography>
        </Box>
      </Box>
      <Box sx={slideContentBoxStyle}>
        <Typography
          fontSize={textFontSize * 0.8}
          position="absolute"
          top={slideMinPadding}
          left={slideMinPadding}
          textAlign="center"
          color="text.secondary">
          {t("flashquizz.game.questions.count", { questionsCount: 1, maxQuestions: 5 })}
        </Typography>

        <Box
          top={slideMinPadding * 3 + 20}
          left={slideMinPadding}
          right={slideMinPadding}
          sx={slideResultsGraphContainerStyle}>
          <ResultsGraph
            results={sampleDataList}
            maxHeight="100%"
            correctAnswerId={2}
            showCheckIcon={true}
            valuesFontSize={graphValuesFontSize}
            labelFontSize={graphLabelFontSize}
            paddingBottom={graphPaddingBottom}
            iconSize={graphIconSize}
            dividerWidth={graphDividerWidth}
            dividerMargin={graphDividerMargin}
          />
        </Box>

        <Typography fontSize={textFontSize} bottom={slideMinPadding * 4} left="50%" sx={slideResponsesCountStyle}>
          {t("flashquizz.game.nb.responses", { nbResponses: 1 })}
        </Typography>

        <ScaledButtonContainer scale={scale}>
          <Button variant="contained" color="primary" startIcon={<StarIcon />}>
            {t("flashquizz.game.classement")}
          </Button>
        </ScaledButtonContainer>
      </Box>
    </PresentationSlide>
  );
};

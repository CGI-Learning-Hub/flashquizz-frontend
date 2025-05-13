import { Box, Typography } from "@cgi-learning-hub/ui";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutline";
import { motion } from "framer-motion";
import { FC, useMemo } from "react";

import { BAR_COLORS } from "@/core/consts/const";

import {
  ColorBlocksSection,
  CustomDivider,
  IconCheckWrapper,
  LabelsSection,
  ResultBar,
  ResultsGraphItem,
  TextLabelWrapper,
  resultsGraphStyle,
  textLabelStyle,
} from "./style";
import { IResultsGraphProps } from "./types";

export const ResultsGraph: FC<IResultsGraphProps> = ({
  results,
  maxHeight = 300,
  showCheckIcon = true,
  showValues = true,
  correctAnswerId,
  graphGap = 6,
  labelFontSize = "0.875rem",
  valuesFontSize = "1rem",
  paddingBottom = 4.6,
  iconSize = 24,
  dividerWidth = 2,
  dividerMargin = 1.5,
}) => {
  const { normalizedResults } = useMemo(() => {
    if (!results.length) return { normalizedResults: [], maxBarHeightPercent: 100, maxCount: 0 };

    const maxValue = Math.max(...results.map(result => result.count));
    const maxBarHeightPercent = 70;

    return {
      maxCount: maxValue,
      maxBarHeightPercent,
      normalizedResults: results.map(result => ({
        ...result,
        heightPercentage: maxValue > 0 ? (result.count / maxValue) * maxBarHeightPercent : 0,
      })),
    };
  }, [results]);

  const fewResponses = results.length <= 4;

  const barItems = useMemo(() => {
    return normalizedResults.map((result, index) => {
      const isCorrect = result.id === correctAnswerId;
      const barColor = BAR_COLORS[index % BAR_COLORS.length];
      const minBarHeight = 6;
      const actualHeight = result.count > 0 ? Math.max(result.heightPercentage, minBarHeight) : 0;

      return {
        result,
        isCorrect,
        barColor,
        actualHeight,
      };
    });
  }, [normalizedResults, correctAnswerId]);

  return (
    <Box height={maxHeight} sx={resultsGraphStyle}>
      <ColorBlocksSection fewResponses={fewResponses} graphGap={graphGap}>
        {barItems.map(({ result, isCorrect, barColor, actualHeight }) => (
          <ResultsGraphItem key={result.id} fewResponses={fewResponses}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.3, ease: "easeInOut" }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}>
              {isCorrect && showCheckIcon && (
                <IconCheckWrapper iconSize={iconSize}>
                  <CheckCircleIcon sx={{ width: iconSize, height: iconSize }} />
                </IconCheckWrapper>
              )}

              {showValues && (
                <Typography variant="subtitle1" fontWeight="bold" mb={0.5} fontSize={valuesFontSize}>
                  {result.count}
                </Typography>
              )}
            </motion.div>

            <ResultBar
              initial={{ height: 0 }}
              animate={{ height: `${actualHeight}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              backgroundColor={barColor}
              count={result.count}
            />
          </ResultsGraphItem>
        ))}
      </ColorBlocksSection>

      <CustomDivider
        borderWidth={dividerWidth}
        dividerMargin={dividerMargin}
        normalizedResultsCount={normalizedResults.length}
        graphGap={graphGap}
      />

      <LabelsSection fewResponses={fewResponses} paddingBottom={paddingBottom} graphGap={graphGap}>
        {normalizedResults.map(result => (
          <TextLabelWrapper key={`label-${result.id}`} fewResponses={fewResponses}>
            <Typography
              variant="body2"
              textAlign="center"
              fontSize={labelFontSize}
              sx={textLabelStyle}
              title={result.label}>
              {result.label}
            </Typography>
          </TextLabelWrapper>
        ))}
      </LabelsSection>
    </Box>
  );
};

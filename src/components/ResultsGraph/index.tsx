import { Stack, Typography } from "@cgi-learning-hub/ui";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutline";
import { motion } from "motion/react";
import { FC, useMemo } from "react";

import { BAR_COLORS } from "@/core/consts/const";

import {
  ColorBlocksSection,
  CustomDivider,
  LabelsSection,
  ResultBar,
  ResultsGraphItem,
  TextLabelWrapper,
  resultsGraphStyle,
  textLabelStyle,
} from "./style";
import { IResultsGraphProps } from "./types";

export const ResultsGraph: FC<IResultsGraphProps> = ({ results, showCheckIcon = true, showValues = true }) => {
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
      const isCorrect = result.choice.isCorrect;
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
  }, [normalizedResults]);

  return (
    <Stack flex={1} alignItems="center" sx={resultsGraphStyle}>
      <ColorBlocksSection fewResponses={fewResponses}>
        {barItems.map(({ result, isCorrect, barColor, actualHeight }) => (
          <ResultsGraphItem key={result.choice.id} fewResponses={fewResponses}>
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
                <CheckCircleIcon color="success" sx={{ fontSize: "2.7cqw", marginBottom: "0.1cqw" }} />
              )}

              {showValues && (
                <Typography variant="subtitle1" fontSize="1.7cqw" fontWeight={500} mb={0.5}>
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

      <CustomDivider normalizedResultsCount={normalizedResults.length} />

      <LabelsSection fewResponses={fewResponses}>
        {normalizedResults.map(result => (
          <TextLabelWrapper key={`label-${result.choice.id}`} fewResponses={fewResponses}>
            <Typography
              variant="body2"
              textAlign="center"
              fontSize="1.1cqw"
              sx={textLabelStyle}
              title={result.choice.title}>
              {result.choice.title}
            </Typography>
          </TextLabelWrapper>
        ))}
      </LabelsSection>
    </Stack>
  );
};

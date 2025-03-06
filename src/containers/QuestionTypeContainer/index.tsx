import { Box, Divider, Paper } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { QuestionTypeButton } from "@/components/QuestionTypeButton";
import { useChoiceProvider } from "@/providers/ChoicesProvider";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { buttonListSx, dividerSx, selectorSx, zoneContainerSx } from "./style";
import { questionTypeButtons } from "./types";

export const QuestionTypeContainer: FC = () => {
  const { currentQuestion } = useCurrentSlideProvider();
  const { handleChangeQuestionType } = useChoiceProvider();
  const sortedButtons = [...questionTypeButtons].sort((a, b) => a.zone - b.zone);
  const { t } = useTranslation();

  return (
    <Paper sx={selectorSx} elevation={4}>
      <Box component="ul" sx={buttonListSx}>
        {sortedButtons.map((btn, index) => (
          <Box key={btn.type} sx={zoneContainerSx}>
            {/* Insert divider if zone changes */}
            {index > 0 && sortedButtons[index - 1].zone !== btn.zone && <Divider sx={dividerSx} />}
            <QuestionTypeButton
              label={t(btn.i18nKey)}
              icon={btn.icon}
              selected={btn.type === currentQuestion?.type}
              onClick={() => handleChangeQuestionType(btn.type)}
            />
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

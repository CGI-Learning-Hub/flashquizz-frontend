import { Box, Divider, Paper } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { QuestionTypeButton } from "@/components/QuestionTypeButton";
import { useSlidesProvider } from "@/providers/SlidesProvider";

import { buttonListSx, dividerSx, selectorSx, zoneContainerSx } from "./style";
import { questionTypeButtons } from "./types";

export const QuestionTypeContainer: FC = () => {
  const { currentQuestionType, setCurrentQuestionType } = useSlidesProvider();
  const sortedButtons = [...questionTypeButtons].sort((a, b) => a.zone - b.zone);
  const { t } = useTranslation();

  return (
    <Paper sx={selectorSx}>
      <Box component="ul" sx={buttonListSx}>
        {sortedButtons.map((btn, index) => (
          <Box key={btn.type} sx={zoneContainerSx}>
            {/* Insert divider if zone changes */}
            {index > 0 && sortedButtons[index - 1].zone !== btn.zone && <Divider sx={dividerSx} />}
            <QuestionTypeButton
              label={t(btn.i18nKey)}
              icon={btn.icon}
              selected={btn.type === currentQuestionType}
              onClick={() => setCurrentQuestionType(btn.type)}
            />
          </Box>
        ))}
      </Box>
    </Paper>
  );
};

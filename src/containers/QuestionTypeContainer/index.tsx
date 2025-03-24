import { Box, Divider, Paper } from "@cgi-learning-hub/ui";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";

import { QuestionTypeButton } from "@/components/QuestionTypeButton";
import { ChangeQuestionTypeModal } from "@/components/modals/ChangeQuestionTypeModal";
import { QUESTION_TYPE } from "@/core/enum/questionType";
import { useChoiceProvider } from "@/providers/ChoicesProvider";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import { buttonListSx, dividerSx, selectorSx, zoneContainerSx } from "./style";
import { questionTypeButtons } from "./types";
import { areFieldsFilled } from "./utils";

export const QuestionTypeContainer: FC = () => {
  const { t } = useTranslation();
  const { currentQuestion } = useCurrentSlideProvider();
  const { handleChangeQuestionType } = useChoiceProvider();
  const [selectedQuestionType, setSelectedQuestionType] = useState<QUESTION_TYPE | null>(null);
  const [openModal, setOpenModal] = useState(false);
  if (!currentQuestion) {
    return null;
  }
  const handleChange = (btnType: QUESTION_TYPE) => {
    if (currentQuestion && areFieldsFilled(currentQuestion, btnType, t("flashquizz.slide.choice.default"))) {
      setOpenModal(true);
      setSelectedQuestionType(btnType);
    } else {
      handleChangeQuestionType(btnType);
    }
  };
  const sortedButtons = [...questionTypeButtons].sort((a, b) => a.zone - b.zone);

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
              onClick={() => handleChange(btn.type)}
            />
          </Box>
        ))}
      </Box>
      <ChangeQuestionTypeModal onClose={() => setOpenModal(false)} open={openModal} newType={selectedQuestionType} />
    </Paper>
  );
};

import { Box, Button, Dialog, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useChoiceProvider } from "@/providers/ChoicesProvider";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";

import {
  actionBtnStyle,
  buttonContainerStyle,
  cancelBtnStyle,
  contentStyle,
  contentTextStyle,
  modalHeaderStyle,
  titleStyle,
} from "../style";
import { ChangeQuestionTypeModalProps } from "./types";

export const ChangeQuestionTypeModal: FC<ChangeQuestionTypeModalProps> = ({ open, onClose, newType }) => {
  const { t } = useTranslation();
  const { handleChangeQuestionType } = useChoiceProvider();
  const { currentQuestion } = useCurrentSlideProvider();
  if (!currentQuestion) {
    return null;
  }
  const handleConfirmClick = () => {
    if (newType) {
      handleChangeQuestionType(newType);
    }
    onClose();
  };
  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="modal-question-type-change" fullWidth maxWidth="md">
      <Box sx={modalHeaderStyle}>
        <Typography variant="h6" component="h2" sx={titleStyle}>
          {t("flashquizz.modal.change.question.type.title")}
        </Typography>
      </Box>
      <Box sx={contentStyle}>
        <Typography sx={contentTextStyle}>{t("flashquizz.modal.change.question.type.text.1")}</Typography>
        <Typography sx={contentTextStyle}>{t("flashquizz.modal.change.question.type.text.2")}</Typography>
        <Box sx={buttonContainerStyle}>
          <Button onClick={onClose} sx={cancelBtnStyle} variant="text" color="inherit">
            {t("flashquizz.modal.cancel")}
          </Button>
          <Button variant="contained" color="primary" sx={actionBtnStyle} onClick={handleConfirmClick}>
            {t("flashquizz.modal.confirm")}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

import { Box, Button, Dialog, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { useCurrentSlideProvider } from "@/features/quiz/providers/CurrentSlideProvider";
import { t } from "@/i18n";
import {
  actionBtnStyle,
  buttonContainerStyle,
  cancelBtnStyle,
  contentStyle,
  contentTextStyle,
  modalHeaderStyle,
  titleStyle,
} from "@/shared/styles/modalStyle";

import { IDeleteQuestionModalProps } from "./types";

export const DeleteQuestionModal: FC<IDeleteQuestionModalProps> = ({ open, onClose }) => {
  const { currentQuestion, handleDeleteCurrentQuestion } = useCurrentSlideProvider();

  if (!currentQuestion) {
    return null;
  }

  const onSubmit = () => {
    void handleDeleteCurrentQuestion();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="modal-quiz-creation" fullWidth maxWidth="md">
      <Box sx={modalHeaderStyle}>
        <Typography variant="h6" component="h1" sx={titleStyle}>
          {t("flashquizz.modal.delete.question.title")}
        </Typography>
      </Box>
      <Box sx={contentStyle}>
        <Typography sx={contentTextStyle}>{t("flashquizz.modal.delete.question.text.1")}</Typography>
        <Typography sx={contentTextStyle}>{t("flashquizz.modal.delete.question.text.2")}</Typography>
        <Box sx={buttonContainerStyle}>
          <Button onClick={onClose} sx={cancelBtnStyle} variant="text" color="inherit">
            {t("flashquizz.modal.cancel")}
          </Button>
          <Button variant="contained" color="primary" sx={actionBtnStyle} onClick={onSubmit}>
            {t("flashquizz.modal.delete")}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

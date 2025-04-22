import { Box, Button, Dialog, Typography } from "@cgi-learning-hub/ui";
import { useParams } from "next/navigation";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useSlidesProvider } from "@/providers/SlidesProvider";
import { useDeleteQuestionMutation } from "@/services/api/questions";

import {
  actionBtnStyle,
  buttonContainerStyle,
  cancelBtnStyle,
  contentStyle,
  contentTextStyle,
  modalHeaderStyle,
  titleStyle,
} from "../style";
import { IDeleteQuestionModalProps } from "./types";

export const DeleteQuestionModal: FC<IDeleteQuestionModalProps> = ({ open, onClose }) => {
  const { t } = useTranslation();
  const [deleteQuestion] = useDeleteQuestionMutation();
  const params = useParams();
  const quizzId = params.quizzId as string;
  const { questions } = useSlidesProvider();
  const { currentQuestion, setCurrentQuestion } = useCurrentSlideProvider();

  if (!currentQuestion) {
    return null;
  }

  const onSubmit = async () => {
    try {
      const response = await deleteQuestion({ quizzId: quizzId, questionId: currentQuestion.id.toString() });
      if (response.error) {
        throw new Error(t("flashquizz.notification.error.delete.quizz"));
      }
      toast.success(t("flashquizz.notification.success.delete.question"));
      const questionAfterDelete =
        questions.find(q => q.orderNum === currentQuestion.orderNum + 1) ??
        questions.find(q => q.orderNum === currentQuestion.orderNum - 1) ??
        null;
      setCurrentQuestion(questionAfterDelete);
    } catch (error) {
      toast.error(t("flashquizz.notification.error.delete.question"));
      console.error("erreur lors de la suppression", error);
    }
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="modal-quiz-creation" fullWidth maxWidth="md">
      <Box sx={modalHeaderStyle}>
        <Typography variant="h6" component="h2" sx={titleStyle}>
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
          <Button
            variant="contained"
            color="primary"
            sx={actionBtnStyle}
            onClick={() => {
              void onSubmit();
            }}>
            {t("flashquizz.modal.delete")}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

import { Box, Button, Dialog, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { useQuizzProvider } from "@/features/quiz/providers/QuizzProvider";
import { useQuizzSelectedProvider } from "@/features/quiz/providers/QuizzSelectedProvider";
import { useMoveTrashQuizzMutation } from "@/features/quiz/services/quiz.service";
import { buttonContainerStyle, contentStyle, modalHeaderStyle, titleStyle } from "@/shared/styles/modalStyle";
import { IAllQuizzResponse } from "@/shared/types/response/AllQuizzResponse";

import { IMoveTrashQuizzModalProps } from "./types";

export const MoveTrashQuizzModal: FC<IMoveTrashQuizzModalProps> = ({ open, onClose }) => {
  const { t } = useTranslation();
  const { resetPage } = useQuizzProvider();
  const { selectedQuizzes, resetResources } = useQuizzSelectedProvider();
  const [moveTrash] = useMoveTrashQuizzMutation();

  const onSubmit = async () => {
    try {
      const promises = selectedQuizzes.map(async (quizz: IAllQuizzResponse) => {
        try {
          const id = quizz.id.toString();
          const response = await moveTrash({ id, body: true });
          if (response.error) {
            throw new Error(t("flashquizz.notification.error.delete.quizz"));
          }
          return { status: "fulfilled" as const };
        } catch (error) {
          return { status: "rejected" as const, reason: error };
        }
      });

      const results = await Promise.allSettled(promises);
      const rejectedResults = results.filter((result): result is PromiseRejectedResult => result.status === "rejected");
      if (rejectedResults.length > 0) {
        toast.error(t("flashquizz.notification.error.delete.quizz"));
      } else {
        resetResources();
        toast.success(
          selectedQuizzes.length > 1
            ? t("flashquizz.notification.success.trash.many")
            : t("flashquizz.notification.success.trash"),
        );
      }
    } catch (e) {
      console.error(e);
      toast.error(t("flashquizz.notification.error.delete.quizz"));
    }
    resetPage();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="modal-quiz-trash" fullWidth maxWidth="md">
      <Box sx={modalHeaderStyle}>
        <Typography variant="h6" component="h1" sx={titleStyle}>
          {t("flashquizz.modal.trash.quizz.title")}
        </Typography>
        <Typography variant="subtitle2" gutterBottom fontSize="1.1rem">
          {t("flashquizz.modal.trash.quizz.text")}
        </Typography>
      </Box>

      <Box sx={contentStyle}>
        <Box sx={buttonContainerStyle}>
          <Button onClick={onClose} sx={{ color: "grey.dark", padding: "0 1rem" }} variant="text" color="inherit">
            {t("flashquizz.modal.cancel")}
          </Button>
          <Button
            variant="contained"
            color="primary"
            sx={{
              padding: "0 1rem",
            }}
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

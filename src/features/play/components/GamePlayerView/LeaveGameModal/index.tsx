import { Box, Button, Dialog, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import {
  actionBtnStyle,
  buttonContainerStyle,
  cancelBtnStyle,
  contentStyle,
  contentTextStyle,
  modalHeaderStyle,
  titleStyle,
} from "@/shared/styles/modalStyle";

import { LeaveGameModalProps } from "./types";

export const LeaveGameModal: FC<LeaveGameModalProps> = ({ open, onClose, onLeave }) => {
  const { t } = useTranslation();

  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="modal-game-leave" fullWidth maxWidth="md">
      <Box sx={modalHeaderStyle}>
        <Typography variant="h6" component="h1" sx={titleStyle}>
          {t("flashquizz.game.players.log.out.quiz")}
        </Typography>
      </Box>
      <Box sx={contentStyle}>
        <Typography sx={contentTextStyle}>{t("flashquizz.game.players.log.out.quiz.sentence.modal")}</Typography>
        <Box sx={buttonContainerStyle}>
          <Button onClick={onClose} sx={cancelBtnStyle} variant="text" color="inherit">
            {t("flashquizz.modal.cancel")}
          </Button>
          <Button variant="contained" color="primary" sx={actionBtnStyle} onClick={onLeave}>
            {t("flashquizz.game.players.log.out.quiz")}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

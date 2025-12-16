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
} from "../style";
import { IGameLogoutModalProps } from "./types";

export const GameLogoutModal: FC<IGameLogoutModalProps> = ({ open, onClose, handleLogout }) => {
  const { t } = useTranslation();
  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="modal-game-logout" fullWidth maxWidth="md">
      <Box sx={modalHeaderStyle}>
        <Typography variant="h6" component="h2" sx={titleStyle}>
          {t("flashquizz.game.players.log.out.quiz")}
        </Typography>
      </Box>
      <Box sx={contentStyle}>
        <Typography sx={contentTextStyle}>{t("flashquizz.game.players.log.out.quiz.sentence.modal")}</Typography>
        <Box sx={buttonContainerStyle}>
          <Button onClick={onClose} sx={cancelBtnStyle} variant="text" color="inherit">
            {t("flashquizz.modal.cancel")}
          </Button>
          <Button variant="contained" color="primary" sx={actionBtnStyle} onClick={() => void handleLogout()}>
            {t("flashquizz.game.players.log.out.quiz")}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

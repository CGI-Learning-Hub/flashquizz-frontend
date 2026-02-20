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

import { IStopPresentationModalProps } from "./types";

export const StopPresentationModal: FC<IStopPresentationModalProps> = ({ open, onClose, handleStop }) => {
  const { t } = useTranslation();
  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="modal-stop-presentation" fullWidth maxWidth="md">
      <Box sx={modalHeaderStyle}>
        <Typography variant="h6" component="h1" sx={titleStyle}>
          {t("flashquizz.game.stop.presentation")}
        </Typography>
      </Box>
      <Box sx={contentStyle}>
        <Typography sx={{ ...contentTextStyle, whiteSpace: "pre-line" }}>
          {t("flashquizz.game.stop.presentation.text")}
        </Typography>
        <Box sx={buttonContainerStyle}>
          <Button onClick={onClose} sx={cancelBtnStyle} variant="text" color="inherit">
            {t("flashquizz.modal.cancel")}
          </Button>
          <Button variant="contained" color="primary" sx={actionBtnStyle} onClick={handleStop}>
            {t("flashquizz.game.close.presentation")}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

import { Box, Button, Dialog, Paper, Typography } from "@cgi-learning-hub/ui";
import PhotoIcon from "@mui/icons-material/Photo";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { addZoneItemStyle, allZoneStyle, modalHeaderStyle, titleStyle } from "@/components/modals/style";

import { IChooseZoneModalProps } from "./types";

export const ChooseZoneModal: FC<IChooseZoneModalProps> = ({ open, onClose, createTextZone, createMediaZone }) => {
  const { t } = useTranslation();

  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="modal-quiz-trash" fullWidth maxWidth="md">
      <Box sx={modalHeaderStyle}>
        <Typography variant="h6" component="h2" sx={titleStyle}>
          {t("flashquizz.modal.add.zone")}
        </Typography>
      </Box>

      <Box sx={allZoneStyle}>
        <Button variant="text" onClick={createTextZone}>
          <Paper elevation={3} sx={addZoneItemStyle}>
            <TextFieldsIcon sx={{ width: "2rem", height: "2rem" }} />
            <Typography component="h3" fontSize="1.3rem">
              {t("flashquizz.modal.add.zone.text")}
            </Typography>
          </Paper>
        </Button>
        <Button variant="text" onClick={createMediaZone}>
          <Paper elevation={3} sx={addZoneItemStyle}>
            <PhotoIcon sx={{ width: "2rem", height: "2rem" }} />
            <Typography component="h3" fontSize="1.3rem">
              {t("flashquizz.modal.add.zone.media")}
            </Typography>
          </Paper>
        </Button>
      </Box>
    </Dialog>
  );
};

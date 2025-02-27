import { Box, Button, Dropzone, IconButton, TextField } from "@cgi-learning-hub/ui";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import CloseIcon from "@mui/icons-material/Close";
import { FC, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { PreviewFile } from "@/components/PreviewFile";
import { ChooseZoneModal } from "@/components/modals/ChooseZoneModal";
import { Slide } from "@/components/slides/Slide";

import { addZoneStyle } from "./style";
import { SlidePresentationProps } from "./types";

export const SlidePresentation: FC<SlidePresentationProps> = () => {
  const { t } = useTranslation();
  const [openModal, setOpenModal] = useState(false);
  const [hasTextZone, setHasTextZone] = useState(false);
  const [hasMediaZone, setHasMediaZone] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const createMediaZone = () => {
    setHasMediaZone(true);
    setOpenModal(false);
  };

  const deleteMediaZone = () => {
    setHasMediaZone(false);
  };

  const createTextZone = () => {
    setHasTextZone(true);
    setOpenModal(false);
  };

  const deleteTextZone = () => {
    setHasTextZone(false);
  };

  const handleDrop = (files: File[]) => {
    if (files.length > 0) {
      const file = files[0];
      setFile(file);
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
    }
  };

  const onReset = () => {
    setFile(null);
    setPreviewUrl(null);
  };

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <Slide hasDeleteButton={true} handleDelete={() => console.log("delete")}>
      <TextField color="primary" variant="standard" label={t("flashquizz.title")} fullWidth />
      {!hasTextZone && !hasMediaZone && (
        <Box sx={addZoneStyle}>
          <Button color="primary" variant="contained" startIcon={<AddCircleIcon />} onClick={() => setOpenModal(true)}>
            {t("flashquizz.slide.create.zone")}
          </Button>
        </Box>
      )}
      {hasTextZone && (
        <Box>
          <TextField
            color="primary"
            label={t("flashquizz.modal.add.zone.text")}
            fullWidth
            multiline
            rows={6}
            sx={{ mt: 2 }}
          />
          <IconButton
            onClick={deleteTextZone}
            disableRipple={true}
            sx={{
              position: "absolute",
            }}>
            <CloseIcon />
          </IconButton>
        </Box>
      )}
      {hasMediaZone && (
        <Box
          sx={{
            mt: 2,
            flexGrow: 1,
            display: "flex",
            width: "100%",
            height: "100%",
            overflow: "visible",
            alignItems: "flex-start",
          }}>
          {!file || !previewUrl ? (
            <>
              <Dropzone
                information={t("flashquizz.slide.presentation.media.information")}
                onDrop={handleDrop}
                multiple={false}
                maxSize={5000000000}
                width="100%"
                height="100%"
              />
              <IconButton
                onClick={deleteMediaZone}
                disableRipple={true}
                sx={{
                  right: "-32px",
                  alignSelf: "flex-start",
                }}>
                <CloseIcon />
              </IconButton>
            </>
          ) : (
            <PreviewFile file={file} previewUrl={previewUrl} onReset={onReset} />
          )}
        </Box>
      )}

      <ChooseZoneModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        createTextZone={createTextZone}
        createMediaZone={createMediaZone}
      />
    </Slide>
  );
};

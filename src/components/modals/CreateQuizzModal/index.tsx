import { Button, FormControl, ImagePicker, InputLabel, TextField, Dialog } from "@cgi-learning-hub/ui";
import CloseIcon from "@mui/icons-material/Close";
import InfoIcon from "@mui/icons-material/InfoOutlined";
import {
  Box,
  IconButton,
  MenuItem,
  Select,
  SelectChangeEvent,
  Switch,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { Theme } from "node_modules/@cgi-learning-hub/theme/dist";
import { ChangeEvent, FC, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { RANK } from "@/core/enum/rank";
import { WINNERS } from "@/core/enum/winners";
import { useCreateQuizzMutation } from "@/services/api/quizz.service";
import { QuizzPayload } from "@/types/payload/QuizzPayload";

import { MobileLabel } from "./MobileImageLabel";
import { ContentInput, ContentStyle, IconButtonStyle, InputContainer, ModalHeaderStyle, ModalWrapper } from "./style";
import { CreateQuizzModalProps } from "./types";

export const CreateQuizzModal: FC<CreateQuizzModalProps> = ({ open, onClose }) => {
  const { t } = useTranslation();
  const isSmallScreen = useMediaQuery("(max-width:599px)");
  const [title, setTitle] = useState<string>("");
  const [isPublic, setIsPublic] = useState<boolean>(false);
  const [rank, setRank] = useState<RANK>(RANK.EVERYTIME);
  const [winners, setWinners] = useState<WINNERS>(WINNERS.THREE);
  const [file, setFile] = useState<File | null>(null);
  const [createQuizz] = useCreateQuizzMutation();

  const resetFields = () => {
    setTitle("");
    setIsPublic(false);
    setRank(RANK.EVERYTIME);
    setWinners(WINNERS.THREE);
  };

  const handleFile = (fileEmit: File | null) => {
    setFile(fileEmit);
  };

  const onSubmit = async () => {
    if (!file) {
      return;
    }
    const formData = new FormData();
    formData.append("title", title);
    formData.append("public", isPublic.toString());
    formData.append("displayRanking", rank.toString());
    formData.append("nbOfWinnersDisplayed", winners.toString());
    formData.append("image", file);
    try {
      const result = await createQuizz(formData);
      if (result.error) {
        toast.error(t("flashquizz.notification.create.quizz.error"), {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      }
      toast.success(t("flashquizz.notification.create.quizz.success"), {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } catch (error) {
      console.error(error);
    }
    onClose();
    resetFields();
  };

  return (
    <Dialog
      open={open}
      onClose={() => {
        onClose();
        resetFields();
      }}
      aria-labelledby="modal-quiz-creation"
      fullWidth
      maxWidth="md"
    >
        <Box sx={ModalHeaderStyle}>
          <Typography
            variant="h6"
            component="h2"
            sx={{
              color: theme => (theme as unknown as Theme)?.palette?.grey?.darker ?? "#383D3E",
              fontSize: "1.75rem",
              fontWeight: "600",
              marginBottom: "0.5rem",
            }}>
            {t("flashquizz.modal.create.quizz.title")}
          </Typography>

          <Typography
            variant="subtitle2"
            gutterBottom
            sx={{
              marginBottom: "1.5rem",
              fontSize: "1.1rem",
            }}>
            {t("flashquizz.modal.create.quizz.subtitle")}
          </Typography>
        </Box>

        <IconButton
          onClick={() => {
            onClose();
            resetFields();
          }}
          sx={IconButtonStyle}>
          <CloseIcon sx={{ width: "1.5rem", height: "1.5rem" }} />
        </IconButton>

        <Box sx={ContentStyle}>
          <InputContainer>
            <Box>
              <ImagePicker
                onFileChange={handleFile}
                width={isSmallScreen ? "100%" : "160px"}
                height="160px"
                information={t("flashquizz.modal.image.information")}
                {...(isSmallScreen && { defaultLabel: <MobileLabel /> })}
              />
              {!file && (
                <Typography sx={{ color: theme => theme.palette.error.main, fontSize: "0.8rem", marginTop: "0.5rem" }}>
                  {t("flashquizz.modal.image.required") + " *"}
                </Typography>
              )}
            </Box>

            <ContentInput
              sx={{
                marginTop: { xs: "1.5rem", sm: "0" },
              }}>
              <TextField
                id="input-title"
                label={t("flashquizz.modal.create.quizz.title.placeholder")}
                value={title}
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  setTitle(event.target.value);
                }}
                required
              />
              <Box sx={{ marginTop: "1rem" }}>
                <Typography component="span">{t("flashquizz.modal.create.quizz.public")}</Typography>
                <Tooltip placement="top" title={t("flashquizz.modal.create.quizz.public.tooltip")}>
                  <IconButton>
                    <InfoIcon />
                  </IconButton>
                </Tooltip>
                <Typography component="span">:</Typography>
                <Switch
                  checked={isPublic}
                  onChange={(event: ChangeEvent<HTMLInputElement>) => setIsPublic(event.target.checked)}
                />
              </Box>
              <FormControl sx={{ marginTop: "1rem", width: "100%", maxWidth: "275px" }}>
                <InputLabel
                  id="rank-select-label"
                  sx={{
                    bgcolor: "#FFFFFF",
                  }}>
                  {t("flashquizz.modal.create.quizz.ranks")}{" "}
                  <Box component="span" sx={{ color: theme => theme.palette.error.main }}>
                    *
                  </Box>
                </InputLabel>
                <Select
                  value={rank}
                  onChange={(event: SelectChangeEvent<unknown>) => setRank(event.target.value as RANK)}
                  labelId="rank-select-label"
                  id="rank-select"
                  label={t("flashquizz.modal.create.quizz.ranks")}>
                  {Object.values(RANK).map(rank => (
                    <MenuItem key={rank} value={rank}>
                      {t(`flashquizz.ranks.${rank.toLowerCase()}`)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl sx={{ marginTop: "1rem", width: "100%", maxWidth: "275px" }}>
                <InputLabel
                  id="winners-select-label"
                  sx={{
                    bgcolor: "#FFFFFF",
                  }}>
                  {t("flashquizz.modal.create.quizz.winners")}{" "}
                  <Box component="span" sx={{ color: theme => theme.palette.error.main }}>
                    *
                  </Box>
                </InputLabel>
                <Select
                  labelId="winners-select-label"
                  id="winners-select"
                  label={t("flashquizz.modal.create.quizz.winners")}
                  value={winners}
                  onChange={(event: SelectChangeEvent<unknown>) => setWinners(event.target.value as WINNERS)}>
                  {Object.values(WINNERS).map(winner => (
                    <MenuItem key={winner} value={winner}>
                      {t(`flashquizz.winners.${winner.toLowerCase()}`)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </ContentInput>
          </InputContainer>

          <Box
            sx={{
              py: 3,
              display: "flex",
              justifyContent: "flex-end",
              gap: 1,
            }}>
            <Button
              onClick={() => {
                onClose();
                resetFields();
              }}
              sx={{ color: "grey.dark", padding: "0 1rem" }}
              variant="text"
              color="inherit">
              {t("flashquizz.modal.cancel")}
            </Button>
            <Button
              variant="contained"
              color="primary"
              sx={{
                padding: "0 1rem",
              }}
              onClick={onSubmit}
              disabled={!title || !file}>
              {t("flashquizz.modal.save")}
            </Button>
          </Box>
        </Box>
    </Dialog>
  );
};

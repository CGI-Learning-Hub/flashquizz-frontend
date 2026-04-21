import { Theme } from "@cgi-learning-hub/theme";
import {
  Box,
  Button,
  Dialog,
  FormControl,
  IconButton,
  ImagePicker,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Switch,
  TextField,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@cgi-learning-hub/ui";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import InfoIcon from "@mui/icons-material/InfoOutlined";
import { ChangeEvent, FC, useEffect, useState } from "react";
import { FileRejection } from "react-dropzone";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { contentStyle, modalHeaderStyle } from "@/components/modals/style";
import { RANK } from "@/core/enum/rank";
import { WINNERS } from "@/core/enum/winners";
import { fileUrl } from "@/core/utils";
import { useEnvironment } from "@/providers/EnvironmentProvider";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/enums";
import { useQuizzProvider } from "@/providers/QuizzProvider";
import { useQuizzSelectedProvider } from "@/providers/QuizzSelectedProvider";
import {
  useCreateQuizzMutation,
  useDuplicateTemplateMutation,
  useGetOneQuizzQuery,
  useUpdateQuizzMutation,
} from "@/services/api/quizz.service";

import { MobileLabel } from "./MobileImageLabel";
import { ContentInput, InputContainer } from "./style";
import { ICreateQuizzModalProps } from "./types";
import { ACCEPTED_IMAGE_TYPES, ACCEPTED_MIME_TYPES } from "./utils";

export const CreateQuizzModal: FC<ICreateQuizzModalProps> = ({ open, onClose }) => {
  const { t } = useTranslation();
  const { selectedQuizzes, resetResources } = useQuizzSelectedProvider();
  const { resetPage } = useQuizzProvider();
  const { activeModal, selectedTemplateId, selectedTemplateName, openModal } = useModalProvider();
  const [duplicateTemplate] = useDuplicateTemplateMutation();
  const { data: quizz } = useGetOneQuizzQuery(selectedQuizzes[0]?.id?.toString(), {
    skip: !selectedQuizzes.length || selectedQuizzes.length > 1,
    refetchOnMountOrArgChange: true,
  });
  const isSmallScreen = useMediaQuery(theme => theme.breakpoints.down("tablet"));
  const [title, setTitle] = useState<string>("");
  const [isPublic, setIsPublic] = useState<boolean>(false);
  const [rank, setRank] = useState<RANK>(RANK.EVERYTIME);
  const [winners, setWinners] = useState<WINNERS>(WINNERS.THREE);
  const [image, setImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [createQuizz] = useCreateQuizzMutation();
  const [updateQuizz] = useUpdateQuizzMutation();
  const environment = useEnvironment();
  const dislayMaxSizeFile = (Number(environment.maxSizeFile) / 1000000).toString();

  useEffect(() => {
    if (selectedQuizzes.length !== 1) {
      resetFields();
    }
  }, [selectedQuizzes]);

  useEffect(() => {
    if (quizz && selectedQuizzes.length === 1) {
      setTitle(quizz.title);
      setIsPublic(quizz.public);
      setRank(quizz.displayRanking);
      setWinners(quizz.nbOfWinnersDisplayed);
      setImage(quizz.image);
    }
  }, [quizz, selectedQuizzes]);

  useEffect(() => {
    if (!open) {
      resetFields();
    }
  }, [open]);

  const resetFields = () => {
    setTitle("");
    setIsPublic(false);
    setRank(RANK.EVERYTIME);
    setWinners(WINNERS.THREE);
    setImage("");
    setFile(null);
  };

  const handleClose = () => {
    resetResources();
    onClose();
  };

  const handleFile = (fileEmit: File | null) => {
    if (fileEmit) {
      if (fileEmit.type === "image/svg+xml" || fileEmit.name.toLowerCase().endsWith(".svg")) {
        toast.error(t("flashquizz.notification.upload.invalid.type.error"));
        return;
      }
      if (!ACCEPTED_MIME_TYPES.includes(fileEmit.type)) {
        toast.error(t("flashquizz.notification.upload.invalid.type.error"));
        return;
      }
    }
    setFile(fileEmit);
  };

  const handleError = (fileRejections: FileRejection[]) => {
    if (fileRejections.length > 0) {
      const rejection = fileRejections[0];
      const isSizeError = rejection.errors.some(error => error.code === "file-too-large");

      if (isSizeError) {
        toast.error(t("flashquizz.notification.upload.large.image.error", { maxSizeFile: dislayMaxSizeFile }));
      } else {
        toast.error(t("flashquizz.notification.upload.invalid.type.error"));
      }
    }
  };

  const handleDuplicateTemplate = async () => {
    if (selectedTemplateId?.toString() === undefined) return;
    const duplicateResult = await duplicateTemplate(selectedTemplateId.toString());
    if (duplicateResult.error) {
      toast.error(t("flashquizz.notification.create.quizz.error"));
      return;
    }
    const newQuizzId = duplicateResult.data.id;
    if (!newQuizzId) return;

    const formData = buildFormData();
    const updateResult = await updateQuizz({ id: newQuizzId.toString(), body: formData });
    if (updateResult.error) {
      toast.error(t("flashquizz.notification.create.quizz.error"));
    } else {
      toast.success(t("flashquizz.notification.create.quizz.success"));
    }
  };

  const onSubmit = async () => {
    try {
      if (activeModal === ModalEnum.EDIT_QUIZZ || selectedTemplateId === null || selectedTemplateId === 0) {
        if (!file && !image) return;
      }

      if (activeModal === ModalEnum.EDIT_QUIZZ) {
        const result = await updateQuizz({ id: quizz?.id.toString() ?? "", body: buildFormData() });
        if (result.error) {
          toast.error(t("flashquizz.notification.update.quizz.error"));
        } else {
          toast.success(t("flashquizz.notification.update.quizz.success"));
        }
      } else if (selectedTemplateId !== null && selectedTemplateId !== 0) {
        await handleDuplicateTemplate();
      } else {
        const result = await createQuizz(buildFormData());
        if (result.error) {
          toast.error(t("flashquizz.notification.create.quizz.error"));
        } else {
          toast.success(t("flashquizz.notification.create.quizz.success"));
        }
      }
    } catch (error) {
      console.error(error);
    }
    resetPage();
    handleClose();
  };

  const buildFormData = () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("public", isPublic.toString());
    formData.append("displayRanking", rank.toString());
    formData.append("nbOfWinnersDisplayed", winners.toString());
    if (file) formData.append("image", file);
    return formData;
  };

  if (!open) return null;

  return (
    <Dialog open={open} onClose={handleClose} aria-labelledby="modal-quiz-creation" fullWidth maxWidth="md">
      <Box sx={modalHeaderStyle}>
        <Typography
          variant="h6"
          component="h1"
          sx={{
            color: theme => (theme as unknown as Theme).palette.grey.darker,
            fontSize: "1.75rem",
            fontWeight: "600",
            marginBottom: "0.5rem",
          }}>
          {activeModal === ModalEnum.EDIT_QUIZZ
            ? t("flashquizz.modal.edit.quizz.title")
            : t("flashquizz.modal.create.quizz.title")}
        </Typography>

        {activeModal === ModalEnum.CREATE_QUIZZ && selectedTemplateId !== null && (
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <IconButton
              size="small"
              onClick={() => {
                openModal(ModalEnum.CHOOSE_TEMPLATE);
              }}>
              <ChevronLeftIcon />
            </IconButton>
            <Typography fontStyle="italic" fontSize="0.9rem" color="theme.palette.primary.main">
              {selectedTemplateName}
            </Typography>
          </Box>
        )}
      </Box>

      <Box sx={contentStyle}>
        <InputContainer>
          <Box>
            <ImagePicker
              onFileChange={handleFile}
              width={isSmallScreen ? "100%" : "161px"}
              height="160px"
              information={t("flashquizz.modal.image.information")}
              {...(isSmallScreen && { defaultLabel: <MobileLabel /> })}
              initialFile={fileUrl(image)}
              maxSize={Number(environment.maxSizeFile)}
              onDropRejected={handleError}
              accept={ACCEPTED_IMAGE_TYPES}
            />
            {!file && !image && (
              <Typography sx={{ color: theme => theme.palette.error.main, fontSize: "0.8rem", marginTop: "0.5rem" }}>
                {t("flashquizz.modal.image.required") + "\u00A0*"}
              </Typography>
            )}
          </Box>
          <ContentInput
            sx={{
              marginTop: { mobile: "1.5rem", tablet: "0" },
            }}>
            <TextField
              id="input-title"
              label={t("flashquizz.modal.create.quizz.title.placeholder")}
              value={title}
              onChange={(event: ChangeEvent<HTMLInputElement>) => {
                setTitle(event.target.value);
              }}
              required
              slotProps={{
                htmlInput: { maxLength: 200 },
              }}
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
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  setIsPublic(event.target.checked);
                }}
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
                onChange={(event: SelectChangeEvent<unknown>) => {
                  setRank(event.target.value as RANK);
                }}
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
                onChange={(event: SelectChangeEvent<unknown>) => {
                  setWinners(event.target.value as WINNERS);
                }}>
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
          <Button onClick={handleClose} sx={{ color: "grey.dark", padding: "0 1rem" }} variant="text" color="inherit">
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
            }}
            disabled={!title || (!file && !image)}>
            {t("flashquizz.modal.save")}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

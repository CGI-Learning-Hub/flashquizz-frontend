import { Theme } from "@cgi-learning-hub/theme";
import { Box, Button, Dialog, Paper, Radio, RadioGroup, Typography } from "@cgi-learning-hub/ui";
import { FC, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { contentStyle, modalHeaderStyle } from "@/components/modals/style";
import { BASIC_TEMPLATE } from "@/core/consts/const";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/enums";
import { useQuizzProvider } from "@/providers/QuizzProvider";

import { InputContainer } from "./style";
import { IChooseTemplateModalProps } from "./types";

export const ChooseTemplateModal: FC<IChooseTemplateModalProps> = ({ open, onClose }) => {
  const { t } = useTranslation();
  const [value, setValue] = useState(0);
  const { quizzTemplates } = useQuizzProvider();
  const { openModal } = useModalProvider();

  const allTemplates = [BASIC_TEMPLATE, ...(quizzTemplates ?? [])];

  useEffect(() => {
    if (!open) {
      setValue(0);
    }
  }, [open]);

  if (!open) return null;

  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="modal-quiz-creation" fullWidth maxWidth="md">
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
          {t("flashquizz.modal.create.quizz.title")}
        </Typography>

        <Typography
          variant="subtitle2"
          component="p"
          gutterBottom
          sx={{
            marginBottom: "1.5rem",
            fontSize: "1.1rem",
          }}>
          {t("flashquizz.modal.choose.template.subtitle")}
        </Typography>
      </Box>

      <Box sx={contentStyle}>
        <InputContainer>
          <RadioGroup
            row
            value={value}
            onChange={e => {
              setValue(Number(e.target.value));
            }}
            sx={{ gap: 2 }}>
            {allTemplates.map(template => (
              <Paper
                key={template.id}
                variant="outlined"
                onClick={() => {
                  setValue(template.id);
                }}
                sx={{
                  flex: 1,
                  p: 2,
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 1,
                  borderColor: value === template.id ? "primary.main" : "divider",
                  borderRadius: 2,
                  paddingBottom: 0,
                  justifyContent: "space-between",
                }}>
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
                  <Typography fontWeight="bold" textAlign="center">
                    {template.quizz.title}
                  </Typography>
                  <Typography variant="body2" fontStyle="italic" textAlign="center">
                    {template.description}
                  </Typography>
                </Box>
                <Radio value={template.id} />
              </Paper>
            ))}
          </RadioGroup>
        </InputContainer>
      </Box>

      <Box sx={contentStyle}>
        <Box
          sx={{
            py: 3,
            display: "flex",
            justifyContent: "flex-end",
            gap: 1,
          }}>
          <Button onClick={onClose} sx={{ color: "grey.dark", padding: "0 1rem" }} variant="text" color="inherit">
            {t("flashquizz.modal.cancel")}
          </Button>
          <Button
            variant="contained"
            color="primary"
            sx={{ padding: "0 1rem" }}
            onClick={() => {
              const selectedTemplate = allTemplates.find(t => t.id === value);
              openModal(ModalEnum.CREATE_QUIZZ, value, selectedTemplate?.quizz.title);
            }}>
            {t("flashquizz.modal.next")}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

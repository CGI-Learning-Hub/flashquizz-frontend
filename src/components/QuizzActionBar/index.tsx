"use client";

import { FC, useState } from "react"
import { Box } from "@mui/material"
import { Button } from "@cgi-learning-hub/ui"
import { ActionBarListContainer, ActionBarWrapper } from "./style"
import { QuizzActionBarProps } from "./types"
import { useQuizzSelectedProvider } from "@/providers/QuizzSelectedProvider"
import { useDuplicateQuizzMutation, useGetOneQuizzQuery } from "@/services/api/quizz.service";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";
import { useQuizzProvider } from "@/providers/QuizzProvider";
import { CreateQuizzModal } from "../modals/CreateQuizzModal";
import { Quizz } from "@/types/model/Quizz.model";

export const QuizzActionBar: FC<QuizzActionBarProps> = () => {

  const { t } = useTranslation();
  const { quizzSelected, resetResources } = useQuizzSelectedProvider();
  const [duplicateQuizz] = useDuplicateQuizzMutation();
  const { data: quizz, isLoading } = useGetOneQuizzQuery(quizzSelected[0]?.id?.toString(), {
    skip: !quizzSelected.length || quizzSelected.length > 1,
  });
  const { refreshSearch } = useQuizzProvider();
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalQuizz, setModalQuizz] = useState<Quizz | undefined>(quizz);

  const edit = async () => {
    if (!quizzSelected.length || !quizz || isLoading) {
      toast.error(t("flashquizz.notification.error.anyResource"));
      return;
    }
    setModalQuizz(quizz);
    setModalOpen(true);
  }
  
  const duplicate = async () => {
    if (!quizzSelected.length) {
      toast.error(t("flashquizz.notification.error.anyResource"));
      return;
    }
    try {
      const promises = quizzSelected.map(
        async (quizz: AllQuizzResponse) => {
          try {
            const id = quizz?.id?.toString();
            const response = await duplicateQuizz(id);
            if (response?.error) {
              throw new Error(t("flashquizz.notification.error.duplicate.quizz"));
            }
            return { status: "fulfilled" };
          } catch (error) {
            return { status: "rejected", reason: error };
          }
        },
      );

      const results = await Promise.allSettled(promises);

      const rejectedResults = results.filter(
        (result) => (result as any)?.value?.status === "rejected",
      );

      if (rejectedResults.length > 0) {
        toast.error(t("flashquizz.notification.error.duplicate.quizz"));
      } else {
        resetResources();
        refreshSearch();
        toast.success(
          quizzSelected.length > 1
            ? t("flashquizz.notification.success.many.duplicate")
            : t("flashquizz.notification.success.duplicate")
        );
      }
    } catch (e) {
      console.error(e);
      toast.error(t("flashquizz.notification.error.duplicate.quizz"));
    }
  }

  if (!quizzSelected?.length) return null;

  return (
    <Box sx={ActionBarWrapper}>
      <ActionBarListContainer>
        {quizzSelected.length === 1 && (
          <>
          <Button color="primary" sx={{ color: "common.white" }}>Ouvrir</Button>
          <Button color="primary" sx={{ color: "common.white" }} onClick={edit}>Propriétés</Button>
          </>
        )}
        <Button color="primary" sx={{ color: "common.white" }} onClick={duplicate}>Dupliquer</Button>
        <Button color="primary" sx={{ color: "common.white" }}>Supprimer</Button>
      </ActionBarListContainer>
      <CreateQuizzModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={() => {}} quizz={modalQuizz}/>
    </Box>
  )
}
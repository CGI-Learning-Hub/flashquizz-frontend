"use client";

import { FC, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { QuizzActionBar } from "@/components/QuizzActionBar";
import { useQuizzProvider } from "@/providers/QuizzProvider";
import { useQuizzSelectedProvider } from "@/providers/QuizzSelectedProvider";
import { useTabsProvider } from "@/providers/TabsProvider";
import {
  useDeleteQuizzMutation,
  useDuplicateQuizzMutation,
  useGetOneQuizzQuery,
  useMoveTrashQuizzMutation,
} from "@/services/api/quizz.service";
import { Quizz } from "@/types/model/Quizz.model";
import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

import { MutationResponse } from "./types";

export const QuizzActionBarContainer: FC = () => {
  const { t } = useTranslation();
  const { quizzSelected, resetResources } = useQuizzSelectedProvider();
  const { selectedTab } = useTabsProvider();
  const [duplicateQuizz] = useDuplicateQuizzMutation();
  const [moveTrashQuizz] = useMoveTrashQuizzMutation();
  const [deleteQuizzService] = useDeleteQuizzMutation();
  const { data: quizz, isLoading } = useGetOneQuizzQuery(quizzSelected[0]?.id?.toString(), {
    skip: !quizzSelected.length || quizzSelected.length > 1,
  });
  const { refreshSearch } = useQuizzProvider();
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [modalQuizz, setModalQuizz] = useState<Quizz | undefined>(quizz);

  const handleAction = async (
    quizzSelected: AllQuizzResponse[],
    action: (id: string) => Promise<MutationResponse>,
    successMessage: { many: string; single: string },
    errorMessage: string,
    resetResources: () => void,
    refreshSearch: () => void,
  ) => {
    if (!quizzSelected.length) {
      return;
    }
    try {
      const promises = quizzSelected.map(async (quizz: AllQuizzResponse) => {
        try {
          const id = quizz?.id?.toString();
          const response = await action(id);
          if (response?.error) {
            throw new Error(errorMessage);
          }
          return { status: "fulfilled" as const };
        } catch (error) {
          return { status: "rejected" as const, reason: error };
        }
      });

      const results = await Promise.allSettled(promises);
      const rejectedResults = results.filter((result): result is PromiseRejectedResult => result.status === "rejected");

      if (rejectedResults.length > 0) {
        toast.error(errorMessage);
      } else {
        resetResources();
        refreshSearch();
        toast.success(quizzSelected.length > 1 ? successMessage.many : successMessage.single);
      }
    } catch (e) {
      console.error(e);
      toast.error(errorMessage);
    }
  };

  const actions = {
    edit: () => {
      if (!quizzSelected.length || !quizz || isLoading) {
        toast.error(t("flashquizz.notification.error.anyResource"));
        return;
      }
      setModalQuizz(quizz);
      setModalOpen(true);
    },
    duplicate: async () => {
      try {
        await handleAction(
          quizzSelected,
          id => duplicateQuizz(id).unwrap() as Promise<MutationResponse>,
          {
            single: t("flashquizz.notification.success.duplicate"),
            many: t("flashquizz.notification.success.many.duplicate"),
          },
          t("flashquizz.notification.error.duplicate.quizz"),
          resetResources,
          refreshSearch,
        );
      } catch (e) {
        console.error(e);
      }
    },
    moveTrash: async () => {
      try {
        await handleAction(
          quizzSelected,
          id => moveTrashQuizz({ id, body: { deleted: true } }).unwrap() as Promise<MutationResponse>,
          {
            single: t("flashquizz.notification.success.delete"),
            many: t("flashquizz.notification.success.many.delete"),
          },
          t("flashquizz.notification.error.delete.quizz"),
          resetResources,
          refreshSearch,
        );
      } catch (e) {
        console.error(e);
      }
    },
    restore: async () => {
      try {
        await handleAction(
          quizzSelected,
          id => moveTrashQuizz({ id, body: { deleted: false } }).unwrap() as Promise<MutationResponse>,
          {
            single: t("flashquizz.notification.success.restore"),
            many: t("flashquizz.notification.success.many.restore"),
          },
          t("flashquizz.notification.error.restore.quizz"),
          resetResources,
          refreshSearch,
        );
      } catch (e) {
        console.error(e);
      }
    },
    deleteQuizz: async () => {
      try {
        await handleAction(
          quizzSelected,
          id => deleteQuizzService(id).unwrap() as Promise<MutationResponse>,
          {
            single: t("flashquizz.notification.success.delete"),
            many: t("flashquizz.notification.success.many.delete"),
          },
          t("flashquizz.notification.error.delete.quizz"),
          resetResources,
          refreshSearch,
        );
      } catch (e) {
        console.error(e);
      }
    },
  };

  if (!quizzSelected?.length) return null;

  return (
    <QuizzActionBar
      selectedTab={selectedTab}
      quizzSelected={quizzSelected}
      modalOpen={modalOpen}
      modalQuizz={modalQuizz}
      setModalOpen={setModalOpen}
      actions={actions}
    />
  );
};

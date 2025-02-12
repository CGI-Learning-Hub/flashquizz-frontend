"use client";

import { useRouter } from "next/navigation";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { QuizzActionBar } from "@/components/QuizzActionBar";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/types";
import { useQuizzProvider } from "@/providers/QuizzProvider";
import { useQuizzSelectedProvider } from "@/providers/QuizzSelectedProvider";
import { useTabsProvider } from "@/providers/TabsProvider";
import { useDuplicateQuizzMutation, useMoveTrashQuizzMutation } from "@/services/api/quizz.service";
import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

import { MutationResponse } from "./types";

export const QuizzActionBarContainer: FC = () => {
  const { t } = useTranslation();
  const { openModal } = useModalProvider();
  const { quizzSelected, resetResources } = useQuizzSelectedProvider();
  const { resetPage } = useQuizzProvider();
  const { selectedTab } = useTabsProvider();
  const [duplicateQuizz] = useDuplicateQuizzMutation();
  const [moveTrashQuizz] = useMoveTrashQuizzMutation();
  const router = useRouter();

  const handleAction = async (
    quizzSelected: AllQuizzResponse[],
    action: (id: string) => Promise<MutationResponse>,
    successMessage: { many: string; single: string },
    errorMessage: string,
    resetResources: () => void,
    resetPage: () => void,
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
        toast.success(quizzSelected.length > 1 ? successMessage.many : successMessage.single);
        resetPage();
      }
    } catch (e) {
      console.error(e);
      toast.error(errorMessage);
    }
  };

  const actions = {
    open: () => {
      if (!quizzSelected.length) {
        return toast.error(t("flashquizz.notification.error.anyResource"));
      }
      return router.push(`/quizzies/${quizzSelected[0].id}`);
    },
    edit: () => {
      if (!quizzSelected.length) {
        return toast.error(t("flashquizz.notification.error.anyResource"));
      }
      openModal(ModalEnum.EDIT_QUIZZ);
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
          resetPage,
        );
      } catch (e) {
        console.error(e);
      }
    },
    moveTrash: () => {
      if (!quizzSelected.length) {
        return toast.error(t("flashquizz.notification.error.anyResource"));
      }
      openModal(ModalEnum.MOVE_TRASH);
    },
    restore: async () => {
      try {
        await handleAction(
          quizzSelected,
          id => moveTrashQuizz({ id, body: false }).unwrap() as Promise<MutationResponse>,
          {
            single: t("flashquizz.notification.success.restore"),
            many: t("flashquizz.notification.success.many.restore"),
          },
          t("flashquizz.notification.error.restore.quizz"),
          resetResources,
          resetPage,
        );
      } catch (e) {
        console.error(e);
      }
    },
    deleteQuizz: () => {
      if (!quizzSelected.length) {
        return toast.error(t("flashquizz.notification.error.anyResource"));
      }
      openModal(ModalEnum.DELETE_QUIZZ);
    },
  };

  if (!quizzSelected?.length) return null;

  return <QuizzActionBar selectedTab={selectedTab} quizzSelected={quizzSelected} actions={actions} />;
};

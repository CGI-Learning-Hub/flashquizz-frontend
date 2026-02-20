"use client";

import { useRouter } from "next/navigation";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { useModalProvider } from "@/features/quiz/providers/ModalProvider";
import { ModalEnum } from "@/features/quiz/providers/ModalProvider/enums";
import { useQuizzProvider } from "@/features/quiz/providers/QuizzProvider";
import { useQuizzSelectedProvider } from "@/features/quiz/providers/QuizzSelectedProvider";
import { useTabsProvider } from "@/features/quiz/providers/TabsProvider";
import { useDuplicateQuizzMutation, useMoveTrashQuizzMutation } from "@/features/quiz/services/quiz.service";
import { IAllQuizzResponse } from "@/shared/types/response/AllQuizzResponse";

import { QuizzActionBar } from "./QuizzActionBar";
import { IMutationResponse } from "./types";

export const QuizzActionBarContainer: FC = () => {
  const { t } = useTranslation();
  const { openModal } = useModalProvider();
  const { selectedQuizzes, resetResources } = useQuizzSelectedProvider();
  const { resetPage } = useQuizzProvider();
  const { selectedTab } = useTabsProvider();
  const [duplicateQuizz] = useDuplicateQuizzMutation();
  const [moveTrashQuizz] = useMoveTrashQuizzMutation();
  const router = useRouter();

  const handleAction = async (
    selectedQuizzes: IAllQuizzResponse[],
    action: (id: string) => Promise<IMutationResponse>,
    successMessage: { many: string; single: string },
    errorMessage: string,
    resetResources: () => void,
    resetPage: () => void,
  ) => {
    if (!selectedQuizzes.length) {
      return;
    }
    try {
      const promises = selectedQuizzes.map(async (quizz: IAllQuizzResponse) => {
        try {
          const id = quizz.id.toString();
          const response = await action(id);
          if (response.error) {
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
        toast.success(selectedQuizzes.length > 1 ? successMessage.many : successMessage.single);
        resetPage();
      }
    } catch (e) {
      console.error(e);
      toast.error(errorMessage);
    }
  };

  const actions = {
    open: () => {
      if (!selectedQuizzes.length) {
        return toast.error(t("flashquizz.notification.error.anyResource"));
      }
      router.push(`/quiz/${selectedQuizzes[0].id}`);
    },
    edit: () => {
      if (!selectedQuizzes.length) {
        return toast.error(t("flashquizz.notification.error.anyResource"));
      }
      openModal(ModalEnum.EDIT_QUIZZ);
    },
    duplicate: async () => {
      try {
        await handleAction(
          selectedQuizzes,
          id => duplicateQuizz(id).unwrap() as Promise<IMutationResponse>,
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
      if (!selectedQuizzes.length) {
        return toast.error(t("flashquizz.notification.error.anyResource"));
      }
      openModal(ModalEnum.MOVE_TRASH);
    },
    restore: async () => {
      try {
        await handleAction(
          selectedQuizzes,
          id => moveTrashQuizz({ id, body: false }).unwrap() as Promise<IMutationResponse>,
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
      if (!selectedQuizzes.length) {
        return toast.error(t("flashquizz.notification.error.anyResource"));
      }
      openModal(ModalEnum.DELETE_QUIZZ);
    },
  };

  if (!selectedQuizzes.length) return null;

  return <QuizzActionBar selectedTab={selectedTab} selectedQuizzes={selectedQuizzes} actions={actions} />;
};

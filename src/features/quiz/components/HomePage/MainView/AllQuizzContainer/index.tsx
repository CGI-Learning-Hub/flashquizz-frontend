import { EmptyState } from "@cgi-learning-hub/ui";
import { FC, useEffect } from "react";
import { useTranslation } from "react-i18next";

import { useQuizzProvider } from "@/features/quiz/providers/QuizzProvider";
import { useTabsProvider } from "@/features/quiz/providers/TabsProvider";
import { EmptyStateFlashquizz } from "@/shared/components/SVG/EmptyStateFlashquizz";

import { AllQuizz } from "./AllQuizz";

export const AllQuizzContainer: FC = () => {
  const { quizzes, hasMoreQuizzes, search, isLoading, loadMoreQuizzes } = useQuizzProvider();
  const { selectedTab } = useTabsProvider();
  const { t } = useTranslation();

  const emptyState = (
    <EmptyState
      image={<EmptyStateFlashquizz />}
      title={
        selectedTab.name === t("flashquizz.home.tabs.bin")
          ? t("flashquizz.bin.empty.state")
          : search
            ? t("flashquizz.quizz.empty.state.search")
            : t("flashquizz.quizz.empty.state")
      }
      slotProps={{
        title: {
          component: "p",
          fontWeight: 400,
        },
      }}
    />
  );

  // scrollbar always visible
  useEffect(() => {
    document.body.style.overflowY = "scroll";
    return () => {
      document.body.style.overflowY = "auto";
    };
  }, []);

  return (
    <AllQuizz
      quizzes={quizzes}
      hasMoreQuizzes={hasMoreQuizzes}
      isLoading={isLoading}
      onLoadMore={loadMoreQuizzes}
      emptyState={emptyState}
      title={t(selectedTab.name)}
      icon={selectedTab.icon}
    />
  );
};

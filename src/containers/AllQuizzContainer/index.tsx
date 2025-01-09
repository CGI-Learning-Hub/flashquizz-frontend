import { AllQuizz } from "@/components/AllQuizz";
import { EmptyState } from "@/components/EmptyState";
import { useQuizzProvider } from "@/providers/QuizzProvider";
import { useTabsProvider } from "@/providers/TabsProvider";
import { FC, useEffect } from "react";
import { useTranslation } from "react-i18next";

export const AllQuizzContainer: FC = () => {
  const { quizzes, hasMoreQuizzes, search, isLoading, loadMoreQuizzes } = useQuizzProvider();
  const { selectedTab } = useTabsProvider();
  const { t } = useTranslation();

  const emptyState = (
    <EmptyState
      title={
        selectedTab.name === "flashquizz.home.tabs.bin"
          ? "flashquizz.bin.empty.state"
          : search
            ? "flashquizz.quizz.empty.state.search"
            : "flashquizz.quizz.empty.state"
      }
    />
  );

  return (
    <AllQuizz
      quizzes={quizzes}
      hasMoreQuizzes={hasMoreQuizzes}
      isLoading={isLoading}
      onLoadMore={loadMoreQuizzes}
      EmptyStateComponent={emptyState}
      title={t(selectedTab.name)}
      icon={selectedTab.icon}
    />
  );
};

import { useSearchParams } from "next/navigation";
import { FC, createContext, useContext, useEffect, useMemo, useState } from "react";

import { useGetQuizzQuery } from "@/services/api/quizz.service";
import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

import { useTabsProvider } from "../TabsProvider";
import { QuizzProviderContextType, QuizzProviderProps } from "./types";
import { NUMBER_MORE_USERS } from "./utils";

const QuizzProviderContext = createContext<QuizzProviderContextType | null>(null);

export const useQuizzProvider = () => {
  const context = useContext(QuizzProviderContext);
  if (!context) {
    throw new Error("useQuizzProvider must be used within a QuizzProvider");
  }
  return context;
};

export const QuizzProvider: FC<QuizzProviderProps> = ({ children }) => {
  const searchParams = useSearchParams();
  const [quizzes, setQuizzes] = useState<AllQuizzResponse[]>([]);
  const [search, setSearch] = useState<string>(searchParams.get("search") ?? "");
  const [page, setPage] = useState<number>(0);
  const [hasMoreQuizzes, setHasMoreQuizzes] = useState(true);
  const { selectedTab } = useTabsProvider();

  const {
    data: newQuizzes,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetQuizzQuery({
    search,
    page: page.toString(),
    limit: NUMBER_MORE_USERS.toString(),
    deleted: selectedTab.name === "flashquizz.home.tabs.bin",
  });

  useEffect(() => {
    void refreshSearch();
  }, [selectedTab]);

  useEffect(() => {
    if (isError) return;
    if (newQuizzes) setQuizzes(prev => (page === 0 ? newQuizzes : [...prev, ...newQuizzes]));
    if (newQuizzes && newQuizzes.length < NUMBER_MORE_USERS) {
      setHasMoreQuizzes(false);
    } else {
      setHasMoreQuizzes(true);
    }
  }, [newQuizzes]);

  const loadMoreQuizzes = () => {
    if (!hasMoreQuizzes || isLoading || isFetching || isError) return;
    setPage(prev => prev + 1);
  };

  const handleSearch = (newSearch: string) => {
    setSearch(newSearch);
    refreshSearch();
  };

  const resetSearch = () => {
    setSearch("");
  };

  const refreshSearch = () => {
    setPage(0);
    setQuizzes([]);
    setHasMoreQuizzes(true);
  };

  useEffect(() => {
    if (page === 0 && !quizzes.length && hasMoreQuizzes) {
      void refetch();
    }
  }, [page, quizzes, hasMoreQuizzes]);

  const value = useMemo<QuizzProviderContextType>(
    () => ({
      quizzes,
      search,
      hasMoreQuizzes,
      isLoading,
      loadMoreQuizzes,
      handleSearch,
      refreshSearch,
      resetSearch,
    }),
    [quizzes, hasMoreQuizzes, isLoading, search],
  );

  return <QuizzProviderContext.Provider value={value}>{children}</QuizzProviderContext.Provider>;
};

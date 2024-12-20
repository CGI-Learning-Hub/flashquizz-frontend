import { FC, createContext, useContext, useEffect, useMemo, useState } from "react";
import { QuizzProviderContextType, QuizzProviderProps } from "./types";
import { useGetQuizzQuery } from "@/services/api/quizz.service";
import { useSearchParams } from 'next/navigation';
import { NUMBER_MORE_USERS } from "./utils";
import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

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
  const [isLoading, setIsLoading] = useState(false);

  const { data: newQuizzes } = useGetQuizzQuery(
    {
      search,
      page: page.toString(),
      limit: NUMBER_MORE_USERS.toString(),
    }
  );

  useEffect(() => {
    if (page === 0 && newQuizzes) {
      setQuizzes((prev) => {
        const uniqueQuizzes = newQuizzes.filter(
          (newQuiz) => !prev.some((existingQuiz) => existingQuiz.id === newQuiz.id)
        );
        return [...prev, ...uniqueQuizzes];
      });
    } 
  }, [newQuizzes])

  useEffect(() => {
    if (!newQuizzes) {
      return;
    }
    if (newQuizzes && newQuizzes.length === 0) {
      setHasMoreQuizzes(false);
      return;
    }

    setQuizzes((prev) => {
      const uniqueQuizzes = newQuizzes.filter(
        (newQuiz) => !prev.some((existingQuiz) => existingQuiz.id === newQuiz.id)
      );
      return [...prev, ...uniqueQuizzes];
    });

    if (newQuizzes.length < NUMBER_MORE_USERS) {
      setHasMoreQuizzes(false);
    }
    setIsLoading(false);
  }, [newQuizzes]);

  const loadMoreQuizzes = () => {
    if (!hasMoreQuizzes || isLoading) return;
    setIsLoading(true);
    setPage((prev) => prev + 1);
  };

  const handleSearch = (newSearch: string) => {
    setSearch(newSearch);
    setPage(0);
    setQuizzes([]);
    setHasMoreQuizzes(true);
    setIsLoading(false);
  };

  const resetSearch = () => {
    setSearch("");
    refreshSearch();
  };

  const refreshSearch = () => {
    setPage(0);
    setQuizzes([]);
    setHasMoreQuizzes(true);
    setIsLoading(false);
  };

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
    [quizzes, hasMoreQuizzes, isLoading, search]
  );

  return (
    <QuizzProviderContext.Provider value={value}>
      {children}
    </QuizzProviderContext.Provider>
  );
};

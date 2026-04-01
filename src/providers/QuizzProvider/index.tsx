import { useSearchParams } from "next/navigation";
import { FC, createContext, useContext, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";

import { useGetQuizzQuery, useGetTemplatesQuery } from "@/services/api/quizz.service";
import { RootState } from "@/stores/store";

import { useTabsProvider } from "../TabsProvider";
import { IQuizzProviderContext, IQuizzProviderProps } from "./types";
import { NUMBER_MORE_USERS } from "./utils";

const QuizzProviderContext = createContext<IQuizzProviderContext | null>(null);

export const useQuizzProvider = () => {
  const context = useContext(QuizzProviderContext);
  if (!context) {
    throw new Error("useQuizzProvider must be used within a QuizzProvider");
  }
  return context;
};

export const QuizzProvider: FC<IQuizzProviderProps> = ({ children }) => {
  const searchParams = useSearchParams();

  const [search, setSearch] = useState<string>(searchParams.get("search") ?? "");
  const [page, setPage] = useState<number>(0);
  const [previousLength, setPreviousLength] = useState(0);
  const { selectedTab } = useTabsProvider();

  const token = useSelector((state: RootState) => state.auth.token);

  const queryArgs = {
    search,
    page: page.toString(),
    limit: NUMBER_MORE_USERS.toString(),
    trash: selectedTab.name === "flashquizz.home.tabs.bin",
  };

  const {
    data: quizzes = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetQuizzQuery(queryArgs, {
    refetchOnMountOrArgChange: true,
    skip: !token,
  });

  const { data: quizzTemplates = [] } = useGetTemplatesQuery(undefined, {
    refetchOnMountOrArgChange: true,
    skip: !token,
  });

  useEffect(() => {
    if (page === 0) {
      setPreviousLength(0);
    } else {
      setPreviousLength(quizzes.length);
    }
  }, [page]);

  const hasMoreQuizzes = useMemo(() => {
    const receivedNewData = quizzes.length > previousLength;
    return receivedNewData && quizzes.length >= NUMBER_MORE_USERS;
  }, [quizzes.length, previousLength]);

  const loadMoreQuizzes = () => {
    if (!hasMoreQuizzes || isLoading || isFetching || isError) return;
    if (quizzes.length === previousLength && page > 0) return;
    setPage(prev => prev + 1);
  };

  const handleSearch = (newSearch: string) => {
    setSearch(newSearch);
    setPage(0);
  };

  const resetSearch = () => {
    setSearch("");
    setPage(0);
  };

  const resetPage = () => {
    window.scrollTo(0, 0);
    setPage(prev => {
      if (prev === 0) {
        void refetch();
      }
      return 0;
    });
  };

  const value = useMemo<IQuizzProviderContext>(
    () => ({
      quizzes,
      quizzTemplates,
      search,
      hasMoreQuizzes,
      isLoading: isLoading || isFetching,
      loadMoreQuizzes,
      handleSearch,
      resetSearch,
      resetPage,
      refetch,
    }),
    [quizzes, hasMoreQuizzes, isLoading, isFetching, search, quizzTemplates],
  );
  return (
    <QuizzProviderContext.Provider key={selectedTab.name} value={value}>
      {children}
    </QuizzProviderContext.Provider>
  );
};

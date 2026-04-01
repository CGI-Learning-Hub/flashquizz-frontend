import {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
  QueryActionCreatorResult,
  QueryDefinition,
} from "@reduxjs/toolkit/query";
import { ReactNode } from "react";

import { Tags } from "@/services/enum";
import { IGetIQuizzPayload } from "@/types/payload/GetQuizzPayload";
import { IAllQuizzResponse } from "@/types/response/AllQuizzResponse";
import { ITemplateQuizzResponse } from "@/types/response/TemplateQuizzResponse";

export interface IQuizzProviderProps {
  children: ReactNode;
}

export interface IQuizzProviderContext {
  quizzes?: IAllQuizzResponse[];
  quizzTemplates?: ITemplateQuizzResponse[];
  search: string | null;
  hasMoreQuizzes: boolean;
  isLoading: boolean;
  loadMoreQuizzes: () => void;
  handleSearch: (newSearch: string) => void;
  resetSearch: () => void;
  resetPage: () => void;
  refetch: () => QueryActionCreatorResult<
    QueryDefinition<
      IGetIQuizzPayload,
      BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError, object, FetchBaseQueryMeta>,
      Tags,
      IAllQuizzResponse[],
      "api"
    >
  >;
}

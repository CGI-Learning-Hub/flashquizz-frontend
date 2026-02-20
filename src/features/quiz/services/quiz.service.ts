import { emptySplitApi } from "@/services/api";
import { IQuizz } from "@/shared/types/model/IQuizz.model";
import { IGetIQuizzPayload } from "@/shared/types/payload/GetQuizzPayload";
import { IMoveTrashPayload } from "@/shared/types/payload/MoveTrashPayload";
import { IUpdateIQuizzPayload } from "@/shared/types/payload/UpdateQuizzPayload";
import { IAllQuizzResponse } from "@/shared/types/response/AllQuizzResponse";

export const quizzApi = emptySplitApi.enhanceEndpoints({ addTagTypes: ["Quiz"] }).injectEndpoints({
  endpoints: builder => ({
    getQuizz: builder.query<IAllQuizzResponse[], IGetIQuizzPayload>({
      query: ({ search, page, limit, trash }: IGetIQuizzPayload) => {
        const params = new URLSearchParams();
        if (search?.trim()) params.append("search", search.trim());
        if (page) params.append("page", page);
        if (limit) params.append("limit", limit);
        if (typeof trash === "boolean") params.append("trash", trash.toString());
        return `/quizz?${params.toString()}`;
      },
      serializeQueryArgs: ({ queryArgs }) => {
        const tabKey = queryArgs.trash ? "trash" : "active";
        return `quizz-${tabKey}-${queryArgs.search ?? ""}`;
      },
      merge: (currentCaches, newItems, { arg }) => {
        if (arg.page === "0") {
          return newItems;
        }
        if (newItems.length === 0) {
          return currentCaches;
        }
        const uniqueItems = [...currentCaches];
        newItems.forEach(item => {
          if (!uniqueItems.some(existing => existing.id === item.id)) {
            uniqueItems.push(item);
          }
        });
        return uniqueItems;
      },
      providesTags: (results, error, arg) => [
        { type: "Quiz", id: `LIST_${arg.search}_${arg.trash}` },
        ...(results?.map(quizz => ({
          type: "Quiz" as const,
          id: quizz.id,
        })) ?? []),
      ],
    }),
    getOneQuizz: builder.query<IQuizz, string>({
      query: (id: string) => `/quizz/${id}`,
    }),
    createQuizz: builder.mutation({
      query: (body: FormData) => ({
        url: "/quizz",
        method: "POST",
        body,
      }),
    }),
    duplicateQuizz: builder.mutation({
      query: (id: string) => ({
        url: `/quizz/${id}/duplicate`,
        method: "POST",
      }),
    }),
    updateQuizz: builder.mutation({
      query: (payload: IUpdateIQuizzPayload) => ({
        url: `/quizz/${payload.id}`,
        method: "PUT",
        body: payload.body,
      }),
    }),
    moveTrashQuizz: builder.mutation({
      query: (payload: IMoveTrashPayload) => ({
        url: `/quizz/${payload.id}/trash`,
        method: "PATCH",
        body: payload.body,
      }),
    }),
    deleteQuizz: builder.mutation({
      query: (id: string) => ({
        url: `/quizz/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useCreateQuizzMutation,
  useGetQuizzQuery,
  useGetOneQuizzQuery,
  useDuplicateQuizzMutation,
  useUpdateQuizzMutation,
  useMoveTrashQuizzMutation,
  useDeleteQuizzMutation,
} = quizzApi;

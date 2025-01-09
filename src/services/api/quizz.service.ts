import { Quizz } from "@/types/model/Quizz.model";
import { GetQuizzPayload } from "@/types/payload/GetQuizzPayload";
import { MoveTrashPayload } from "@/types/payload/MoveTrashPayload";
import { UpdateQuizzPayload } from "@/types/payload/UpdateQuizzPayload";
import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

import { emptySplitApi } from "./emptySplitApi.service";

export const quizzApi = emptySplitApi.injectEndpoints({
  endpoints: builder => ({
    getQuizz: builder.query<AllQuizzResponse[], GetQuizzPayload>({
      query: ({ search, page, limit, deleted }: GetQuizzPayload) => {
        const params = new URLSearchParams();
        if (search?.trim()) {
          params.append("search", search.trim());
        }
        if (page) {
          params.append("page", page);
        }
        if (limit) {
          params.append("limit", limit);
        }
        if (typeof deleted === "boolean") {
          params.append("deleted", deleted.toString());
        }
        return `/quizz?${params.toString()}`;
      },
      providesTags: ["Quizz"],
    }),
    getOneQuizz: builder.query<Quizz, string>({
      query: (id: string) => `/quizz/${id}`,
    }),
    createQuizz: builder.mutation({
      query: (body: FormData) => ({
        url: "/quizz",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Quizz"],
    }),
    duplicateQuizz: builder.mutation({
      query: (id: string) => ({
        url: `/quizz/${id}/duplicate`,
        method: "POST",
      }),
      invalidatesTags: ["Quizz"],
    }),
    updateQuizz: builder.mutation({
      query: (payload: UpdateQuizzPayload) => ({
        url: `/quizz/${payload.id}`,
        method: "PUT",
        body: payload.body,
      }),
    }),
    moveTrashQuizz: builder.mutation({
      query: (payload: MoveTrashPayload) => ({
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

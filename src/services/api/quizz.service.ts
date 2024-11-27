import { QuizzPayload } from "@/types/payload/QuizzPayload";

import { emptySplitApi } from "./emptySplitApi.service";

export const quizzApi = emptySplitApi.injectEndpoints({
  endpoints: builder => ({
    createQuizz: builder.mutation({
      query: (body: QuizzPayload) => ({
        url: "/quizz",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Quizz"],
    }),
  }),
});

export const { useCreateQuizzMutation } = quizzApi;

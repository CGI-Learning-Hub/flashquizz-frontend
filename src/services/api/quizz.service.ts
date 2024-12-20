import { emptySplitApi } from "./emptySplitApi.service";
import { GetQuizzPayload } from "@/types/payload/GetQuizzPayload";
import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";

export const quizzApi = emptySplitApi.injectEndpoints({
  endpoints: builder => ({
    getQuizz: builder.query<AllQuizzResponse[], GetQuizzPayload>({
      query: ({ search, page, limit }: GetQuizzPayload) => {
        const params = new URLSearchParams();
        if (search?.trim()) {
          params.append('search', search.trim());
        }
        if (page) {
          params.append('page', page);
        }
        if (limit) {
          params.append('limit', limit);
        }
        return `/quizz?${params.toString()}`;
      },
      providesTags: ["Quizz"]
    }),
    createQuizz: builder.mutation({
      query: (body: FormData) => ({
        url: "/quizz",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Quizz"],
    }),
  }),
});

export const { useCreateQuizzMutation, useGetQuizzQuery } = quizzApi;

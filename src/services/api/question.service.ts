import { Question } from "@/types/model/Question.model";
import { CreateQuestionPayload } from "@/types/payload/CreateQuestionPayload";
import { GetAllQuestionsPayload } from "@/types/payload/GetAllQuestionsPayload";

import { emptySplitApi } from "./emptySplitApi.service";

export const questionApi = emptySplitApi.injectEndpoints({
  endpoints: builder => ({
    getAllQuestion: builder.query<Question[], GetAllQuestionsPayload>({
      query: ({ quizzId }: GetAllQuestionsPayload) => {
        return `/quizz/${quizzId}/questions`;
      },
      providesTags: ["Question"],
    }),

    createQuestion: builder.mutation<void, CreateQuestionPayload>({
      query: ({ body, quizzId }) => ({
        url: `/quizz/${quizzId}/questions`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Question"],
    }),
  }),
});

export const { useGetAllQuestionQuery, useCreateQuestionMutation } = questionApi;

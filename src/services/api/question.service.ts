import { Question } from "@/types/model/Question.model";
import { CreateQuestionPayload } from "@/types/payload/CreateQuestionPayload";
import { DeleteQuestionPayload } from "@/types/payload/DeleteQuestionPayload";
import { GetAllQuestionsPayload } from "@/types/payload/GetAllQuestionsPayload";
import { GetQuestionByIdPayload } from "@/types/payload/GetQuestionByIdPayload";
import { UpdateQuestionPayload } from "@/types/payload/UpdateQuestionPayload";

import { emptySplitApi } from "./emptySplitApi.service";

export const questionApi = emptySplitApi.injectEndpoints({
  endpoints: builder => ({
    getAllQuestion: builder.query<Question[], GetAllQuestionsPayload>({
      query: ({ quizzId }: GetAllQuestionsPayload) => {
        return `/quizz/${quizzId}/questions`;
      },
      providesTags: ["Question"],
    }),

    getQuestionById: builder.query<Question, GetQuestionByIdPayload>({
      query: ({ quizzId, questionId }: GetQuestionByIdPayload) => {
        return `/quizz/${quizzId}/questions/${questionId}`;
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

    updateQuestion: builder.mutation<void, UpdateQuestionPayload>({
      query: ({ body, quizzId, questionId }) => ({
        url: `/quizz/${quizzId}/questions/${questionId}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Question"],
    }),

    deleteQuestion: builder.mutation<void, DeleteQuestionPayload>({
      query: ({ quizzId, questionId }) => ({
        url: `/quizz/${quizzId}/questions/${questionId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Question"],
    }),
  }),
});

export const {
  useGetAllQuestionQuery,
  useCreateQuestionMutation,
  useUpdateQuestionMutation,
  useGetQuestionByIdQuery,
  useDeleteQuestionMutation,
} = questionApi;

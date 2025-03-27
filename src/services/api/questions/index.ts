import { Tags } from "@/services/enum";
import { Question } from "@/types/model/Question.model";
import { CreateQuestionPayload } from "@/types/payload/CreateQuestionPayload";
import { DeleteQuestionPayload } from "@/types/payload/DeleteQuestionPayload";
import { GetAllQuestionsPayload } from "@/types/payload/GetAllQuestionsPayload";
import { GetQuestionByIdPayload } from "@/types/payload/GetQuestionByIdPayload";
import { UpdateQuestionPayload } from "@/types/payload/UpdateQuestionPayload";
import { UpdateQuestionsOrderPayload } from "@/types/payload/UpdateQuestionsOrderPayload";

import { emptySplitApi } from "../emptySplitApi.service";
import { transformQuestion, transformQuestions } from "./utils";

export const questionApi = emptySplitApi.injectEndpoints({
  endpoints: builder => ({
    getAllQuestion: builder.query<Question[], GetAllQuestionsPayload>({
      query: ({ quizzId }: GetAllQuestionsPayload) => {
        return `/quizz/${quizzId}/questions`;
      },
      transformResponse: transformQuestions,
      providesTags: [Tags.QUESTION],
    }),

    getQuestionById: builder.query<Question, GetQuestionByIdPayload>({
      query: ({ quizzId, questionId }: GetQuestionByIdPayload) => {
        return `/quizz/${quizzId}/questions/${questionId}`;
      },
      transformResponse: transformQuestion,
      providesTags: [Tags.QUESTION],
    }),

    createQuestion: builder.mutation<void, CreateQuestionPayload>({
      query: ({ body, quizzId }) => ({
        url: `/quizz/${quizzId}/questions`,
        method: "POST",
        body,
      }),
      invalidatesTags: [Tags.QUESTION],
    }),

    updateQuestion: builder.mutation<void, UpdateQuestionPayload>({
      query: ({ body, quizzId, questionId }) => ({
        url: `/quizz/${quizzId}/questions/${questionId}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: [Tags.QUESTION],
    }),

    deleteQuestion: builder.mutation<void, DeleteQuestionPayload>({
      query: ({ quizzId, questionId }) => ({
        url: `/quizz/${quizzId}/questions/${questionId}`,
        method: "DELETE",
      }),
      invalidatesTags: [Tags.QUESTION],
    }),

    updateQuestionsOrder: builder.mutation<void, UpdateQuestionsOrderPayload>({
      query: ({ quizzId, questionId, newOrder }) => ({
        url: `/quizz/${quizzId}/questions/${questionId}/order/`,
        method: "POST",
        body: newOrder,
      }),
      invalidatesTags: [Tags.QUESTION],
    }),
  }),
});

export const {
  useGetAllQuestionQuery,
  useCreateQuestionMutation,
  useUpdateQuestionMutation,
  useGetQuestionByIdQuery,
  useDeleteQuestionMutation,
  useUpdateQuestionsOrderMutation,
} = questionApi;

import { emptySplitApi } from "@/services/api";
import { IQuestion } from "@/shared/types/model/IQuestion.model";
import { ICreateQuestionPayload } from "@/shared/types/payload/CreateQuestionPayload";
import { IDeleteQuestionPayload } from "@/shared/types/payload/DeleteQuestionPayload";
import { IGetAllQuestionsPayload } from "@/shared/types/payload/GetAllQuestionsPayload";
import { IGetQuestionByIdPayload } from "@/shared/types/payload/GetQuestionByIdPayload";
import { IUpdateQuestionPayload } from "@/shared/types/payload/UpdateQuestionPayload";
import { IUpdateQuestionsOrderPayload } from "@/shared/types/payload/UpdateQuestionsOrderPayload";

import { transformQuestion, transformQuestions } from "./question.utils";
import { IUpdateAllChoicesPayload } from "./types";

export const questionApi = emptySplitApi.enhanceEndpoints({ addTagTypes: ["Question"] }).injectEndpoints({
  endpoints: builder => ({
    getAllQuestion: builder.query<IQuestion[], IGetAllQuestionsPayload>({
      query: ({ quizzId }: IGetAllQuestionsPayload) => {
        return `/quizz/${quizzId}/questions`;
      },
      transformResponse: transformQuestions,
      providesTags: ["Question"],
    }),

    getQuestionById: builder.query<IQuestion, IGetQuestionByIdPayload>({
      query: ({ quizzId, questionId }: IGetQuestionByIdPayload) => {
        return `/quizz/${quizzId}/questions/${questionId}`;
      },
      transformResponse: transformQuestion,
      providesTags: ["Question"],
    }),

    createQuestion: builder.mutation<void, ICreateQuestionPayload>({
      query: ({ body, quizzId }) => ({
        url: `/quizz/${quizzId}/questions`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Question"],
    }),

    updateQuestion: builder.mutation<void, IUpdateQuestionPayload>({
      query: ({ body, quizzId, questionId }) => ({
        url: `/quizz/${quizzId}/questions/${questionId}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Question"],
    }),

    deleteQuestion: builder.mutation<void, IDeleteQuestionPayload>({
      query: ({ quizzId, questionId }) => ({
        url: `/quizz/${quizzId}/questions/${questionId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Question"],
    }),

    updateQuestionsOrder: builder.mutation<void, IUpdateQuestionsOrderPayload>({
      query: ({ quizzId, questionId, newOrder }) => ({
        url: `/quizz/${quizzId}/questions/${questionId}/order/${newOrder}`,
        method: "PUT",
      }),
      invalidatesTags: ["Question"],
    }),

    updateAllChoices: builder.mutation<void, IUpdateAllChoicesPayload>({
      query: ({ quizzId, questionId, body }: IUpdateAllChoicesPayload) => ({
        url: `/quizz/${quizzId}/questions/${questionId}/choices`,
        method: "PUT",
        body,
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
  useUpdateQuestionsOrderMutation,
  useUpdateAllChoicesMutation,
} = questionApi;

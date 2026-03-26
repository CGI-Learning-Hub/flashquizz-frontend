import { Tags } from "@/services/enum";
import { IQuestion } from "@/types/model/IQuestion.model";
import { ICreateQuestionPayload } from "@/types/payload/CreateQuestionPayload";
import { IDeleteQuestionPayload } from "@/types/payload/DeleteQuestionPayload";
import { IDuplicateQuestionPayload } from "@/types/payload/DuplicateQuestionPayload";
import { IGetAllQuestionsPayload } from "@/types/payload/GetAllQuestionsPayload";
import { IGetQuestionByIdPayload } from "@/types/payload/GetQuestionByIdPayload";
import { IUpdateQuestionPayload } from "@/types/payload/UpdateQuestionPayload";
import { IUpdateQuestionsOrderPayload } from "@/types/payload/UpdateQuestionsOrderPayload";

import { emptySplitApi } from "../emptySplitApi.service";
import { transformQuestion, transformQuestions } from "./utils";

export const questionApi = emptySplitApi.injectEndpoints({
  endpoints: builder => ({
    getAllQuestion: builder.query<IQuestion[], IGetAllQuestionsPayload>({
      query: ({ quizzId }: IGetAllQuestionsPayload) => {
        return `/quizz/${quizzId}/questions`;
      },
      transformResponse: transformQuestions,
      providesTags: [Tags.QUESTION],
    }),

    getQuestionById: builder.query<IQuestion, IGetQuestionByIdPayload>({
      query: ({ quizzId, questionId }: IGetQuestionByIdPayload) => {
        return `/quizz/${quizzId}/questions/${questionId}`;
      },
      transformResponse: transformQuestion,
      providesTags: [Tags.QUESTION],
    }),

    createQuestion: builder.mutation<void, ICreateQuestionPayload>({
      query: ({ body, quizzId }) => ({
        url: `/quizz/${quizzId}/questions`,
        method: "POST",
        body,
      }),
      invalidatesTags: [Tags.QUESTION],
    }),

    updateQuestion: builder.mutation<void, IUpdateQuestionPayload>({
      query: ({ body, quizzId, questionId }) => ({
        url: `/quizz/${quizzId}/questions/${questionId}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: [Tags.QUESTION],
    }),

    deleteQuestion: builder.mutation<void, IDeleteQuestionPayload>({
      query: ({ quizzId, questionId }) => ({
        url: `/quizz/${quizzId}/questions/${questionId}`,
        method: "DELETE",
      }),
      invalidatesTags: [Tags.QUESTION],
    }),

    updateQuestionsOrder: builder.mutation<void, IUpdateQuestionsOrderPayload>({
      query: ({ quizzId, questionId, newOrder }) => ({
        url: `/quizz/${quizzId}/questions/${questionId}/order/${newOrder}`,
        method: "PUT",
      }),
      invalidatesTags: [Tags.QUESTION],
    }),

    duplicateQuestion: builder.mutation<IQuestion, IDuplicateQuestionPayload>({
      query: ({ quizzId, questionId, insertAtIndex }) => ({
        url: `/quizz/${quizzId}/questions/${questionId}/duplicate?insertAtIndex=${insertAtIndex}`,
        method: "POST",
      }),
      transformResponse: transformQuestion,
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
  useDuplicateQuestionMutation,
} = questionApi;

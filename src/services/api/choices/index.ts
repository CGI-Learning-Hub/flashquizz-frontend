import { Tags } from "@/services/enum";

import { emptySplitApi } from "../emptySplitApi.service";
import { ICreateChoicePayload, IDeleteChoicePayload, IUpdateChoicePayload } from "./types";

export const choiceApi = emptySplitApi.injectEndpoints({
  endpoints: builder => ({
    createChoice: builder.mutation<void, ICreateChoicePayload>({
      query: ({ quizzId, questionId, body }: ICreateChoicePayload) => ({
        url: `/quizz/${quizzId}/questions/${questionId}/choices`,
        method: "POST",
        body,
      }),
      invalidatesTags: [Tags.QUESTION],
    }),
    updateChoice: builder.mutation<void, IUpdateChoicePayload>({
      query: ({ quizzId, questionId, choiceId, body }: IUpdateChoicePayload) => ({
        url: `/quizz/${quizzId}/questions/${questionId}/choices/${choiceId}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: [Tags.QUESTION],
    }),
    deleteChoice: builder.mutation<void, IDeleteChoicePayload>({
      query: ({ quizzId, questionId, choiceId }: IDeleteChoicePayload) => ({
        url: `/quizz/${quizzId}/questions/${questionId}/choices/${choiceId}`,
        method: "DELETE",
      }),
      invalidatesTags: [Tags.QUESTION],
    }),
  }),
});

export const { useCreateChoiceMutation, useUpdateChoiceMutation, useDeleteChoiceMutation } = choiceApi;

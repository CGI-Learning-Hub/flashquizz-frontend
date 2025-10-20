import { Tags } from "@/services/enum";

import { emptySplitApi } from "../emptySplitApi.service";
import { IUpdateAllChoicesPayload } from "./types";

export const choiceApi = emptySplitApi.injectEndpoints({
  endpoints: builder => ({
    updateAllChoices: builder.mutation<void, IUpdateAllChoicesPayload>({
      query: ({ quizzId, questionId, body }: IUpdateAllChoicesPayload) => ({
        url: `/quizz/${quizzId}/questions/${questionId}/choices`,
        method: "PUT",
        body,
      }),
      invalidatesTags: [Tags.QUESTION],
    }),
  }),
});

export const { useUpdateAllChoicesMutation } = choiceApi;

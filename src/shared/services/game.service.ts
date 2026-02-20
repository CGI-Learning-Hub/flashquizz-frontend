import { emptySplitApi } from "@/services/api";
import { IGame } from "@/shared/types/model/IGame.model";

import { ICreateGamePayload } from "./types";

export const gameApi = emptySplitApi.enhanceEndpoints({ addTagTypes: ["Game"] }).injectEndpoints({
  endpoints: builder => ({
    createGame: builder.mutation<void, ICreateGamePayload>({
      query: ({ quizzId }) => ({
        url: `/quizz/${quizzId}/game/`,
        method: "POST",
      }),
      invalidatesTags: ["Game"],
    }),
    getGameByCode: builder.query<IGame, string>({
      query: gameCode => ({
        url: `/game/public/code/${gameCode}`,
        method: "GET",
      }),
      providesTags: ["Game"],
    }),
  }),
});

export const { useCreateGameMutation, useGetGameByCodeQuery } = gameApi;

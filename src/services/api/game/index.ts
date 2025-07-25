import { Tags } from "@/services/enum";
import { IGame } from "@/types/model/IGame.model";

import { emptySplitApi } from "../emptySplitApi.service";
import { ICreateGamePayload } from "./types";

export const gameApi = emptySplitApi.injectEndpoints({
  endpoints: builder => ({
    createGame: builder.mutation<void, ICreateGamePayload>({
      query: ({ quizzId }) => ({
        url: `/quizz/${quizzId}/game/`,
        method: "POST",
      }),
      invalidatesTags: [Tags.GAME],
    }),
    getGameByCode: builder.query<IGame, string>({
      query: gameCode => ({
        url: `/game/public/code/${gameCode}`,
        method: "GET",
      }),
      providesTags: [Tags.GAME],
    }),
  }),
});

export const { useCreateGameMutation, useGetGameByCodeQuery } = gameApi;

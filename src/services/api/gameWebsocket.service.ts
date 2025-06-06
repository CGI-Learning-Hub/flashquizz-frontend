import { IWebsocketResponse, IWebsocketResponseType } from "@/providers/WebsocketProvider/types";

import { emptySplitApi } from "./emptySplitApi.service";

export const gameWebsocketApi = emptySplitApi.injectEndpoints({
  endpoints: builder => ({
    listenToCode: builder.query<IWebsocketResponse, string>({
      queryFn: () => ({ data: { type: IWebsocketResponseType.PLAYER_JOINED, content: "" } }),
      // eslint-disable-next-line @typescript-eslint/unbound-method
      async onCacheEntryAdded(code, { updateCachedData, cacheEntryRemoved }) {
        const ws = new WebSocket(`${process.env.NEXT_PUBLIC_API_SERVER_WS}/code/${code}`);

        ws.onmessage = (event: MessageEvent<IWebsocketResponse>) => {
          const message = event.data;
          updateCachedData(() => message);
        };

        ws.onerror = err => {
          console.error("WebSocket error:", err);
        };

        await cacheEntryRemoved;
        ws.close();
      },
    }),
  }),
});

export const { useListenToCodeQuery } = gameWebsocketApi;

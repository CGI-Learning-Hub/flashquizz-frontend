import { useEffect } from "react";

import { MESSAGE } from "@/core/consts/const";
import { useGameProvider } from "@/providers/GameProvider";
import { IWebsocketResponse, IWebsocketResponseType } from "@/providers/WebsocketProvider/types";

export function useWebSocketHandler(ws: WebSocket | null) {
  const { setIsStarted } = useGameProvider();

  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent<string>) => {
      try {
        const message: IWebsocketResponse = JSON.parse(event.data) as IWebsocketResponse;

        switch (message.type) {
          case IWebsocketResponseType.GAME_STARTED:
            setIsStarted(true);
            break;
        }
      } catch (err) {
        console.error("WebSocket parse error", err);
      }
    };

    ws.addEventListener(MESSAGE, handleMessage);
    return () => {
      ws.removeEventListener(MESSAGE, handleMessage);
    };
  }, [ws]);
}

import { useParams } from "next/navigation";
import { useEffect } from "react";

import { MESSAGE } from "@/core/consts/const";
import { IQuizGameState } from "@/core/enum/gameState";
import { useGameProvider } from "@/providers/GameProvider";
import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";
import { IWebsocketMembersResponse } from "@/types/websocket/responses/IWebsocketMembersResponse";
import { IAllWebsocketResponses, IWebsocketJoinResponse } from "@/types/websocket/responses/IWebsocketResponse";

export function useWebSocketHandler(ws: WebSocket | null) {
  const { setIsStarted, setCurrentStep, setMyUser, setGameMembers } = useGameProvider();
  const params = useParams();

  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent<string>) => {
      try {
        const message: IAllWebsocketResponses = JSON.parse(event.data) as IAllWebsocketResponses;

        switch (message.type) {
          case IWebsocketResponseType.GAME_STARTED:
            setIsStarted(true);
            break;
          case IWebsocketResponseType.JOIN: {
            const joinMessage = message as IWebsocketJoinResponse;
            setMyUser({
              id: joinMessage.payload.id,
              username: joinMessage.payload.username,
              isAuthor: false,
              ...(joinMessage.payload.color ? { color: joinMessage.payload.color } : {}),
            });
            localStorage.setItem("user", JSON.stringify({ ...joinMessage.payload, code: params.code }));
            setCurrentStep(IQuizGameState.WAITING);
            break;
          }
          case IWebsocketResponseType.MEMBERS: {
            const membersMessage = message as IWebsocketMembersResponse;
            setGameMembers(membersMessage.payload.members);
            break;
          }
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

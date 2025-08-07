import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";

export const submitChoiceMessage = (choiceIds: number[]) => {
  return {
    type: IWebsocketResponseType.ANSWER,
    payload: {
      choiceId: choiceIds,
    },
  };
};

import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";

export const submitChoiceMessage = (choiceIds: number[]) => {
  return {
    type: IWebsocketResponseType.ANSWER,
    payload: {
      // eslint-disable-next-line @typescript-eslint/naming-convention
      choiceId: choiceIds,
    },
  };
};

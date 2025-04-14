import { EVENT_KEY } from "./enum/eventKey";

export const fileUrl = (fileName: string | null) => {
  if (!fileName) return undefined;
  return process.env.NEXT_PUBLIC_API_SERVER + "/files/" + fileName;
};

export const isEnterPressed = (event: React.KeyboardEvent) => {
  return event.key === (EVENT_KEY.ENTER as string);
};

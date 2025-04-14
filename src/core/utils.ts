import { EVENT_KEY } from "./enum/eventKey";

export const fileUrl = (fileName: string | null) => {
  if (!fileName) return undefined;
  return process.env.NEXT_PUBLIC_API_SERVER + "/files/" + fileName;
};

export const isEnterPressed = (event: React.KeyboardEvent) => {
  return event.key === (EVENT_KEY.ENTER as string);
};

export const isSpacePressed = (event: React.KeyboardEvent) => {
  return event.key === (EVENT_KEY.SPACE as string);
};

export const isArrowDownPressed = (event: React.KeyboardEvent) => {
  return event.key === (EVENT_KEY.ARROW_DOWN as string);
};

export const isArrowUpPressed = (event: React.KeyboardEvent) => {
  return event.key === (EVENT_KEY.ARROW_UP as string);
};

export const isArrowLeftPressed = (event: React.KeyboardEvent) => {
  return event.key === (EVENT_KEY.ARROW_LEFT as string);
};

export const isArrowRightPressed = (event: React.KeyboardEvent) => {
  return event.key === (EVENT_KEY.ARROW_RIGHT as string);
};

export const isBackspacePressed = (event: React.KeyboardEvent) => {
  return event.key === (EVENT_KEY.BACKSPACE as string);
};

export const isDeletePressed = (event: React.KeyboardEvent) => {
  return event.key === (EVENT_KEY.DELETE as string);
};

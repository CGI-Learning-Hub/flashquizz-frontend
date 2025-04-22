import { BASE_URL } from "./const";
import { EventKey } from "./enum/eventKey";

export const fileUrl = (fileName: string | null) => {
  if (!fileName) return undefined;
  return (BASE_URL ?? "") + "/files/" + fileName;
};

export const isEnterPressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.ENTER as string);
};

export const isSpacePressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.SPACE as string);
};

export const isArrowDownPressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.ARROW_DOWN as string);
};

export const isArrowUpPressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.ARROW_UP as string);
};

export const isArrowLeftPressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.ARROW_LEFT as string);
};

export const isArrowRightPressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.ARROW_RIGHT as string);
};

export const isBackspacePressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.BACKSPACE as string);
};

export const isDeletePressed = (event: React.KeyboardEvent) => {
  return event.key === (EventKey.DELETE as string);
};

import { JoinMessagePayload, JoinResponsePayload } from "./types";

const KEY = (gameCode: string) => `flashQuizz:game:${gameCode}:user`;

export const saveUser = (gameCode: string, user: JoinResponsePayload) => {
  localStorage.setItem(KEY(gameCode), JSON.stringify(user));
};

export const loadUser = (gameCode: string): JoinMessagePayload | null => {
  const storedUser = localStorage.getItem(KEY(gameCode));

  return storedUser ? (JSON.parse(storedUser) as JoinMessagePayload) : null;
};

export const clearAllGames = () => {
  Object.keys(localStorage)
    .filter(key => key.startsWith("flashQuizz:game:"))
    .forEach(key => {
      localStorage.removeItem(key);
    });
};

"use client";

import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { GamePlayerView } from "@/containers/GamePlayerView";
import { GamePresentationView } from "@/containers/GamePresentationView";
import { useGameProvider } from "@/providers/GameProvider";

export const GameView: FC = () => {
  const { isAuthor } = useGameProvider();

  /*
    ICI SERONT LES APPELS WEBSOCKETS

    socket?.on("connect") ...etc

    socket?.on("members", (newMembers: User[]) => {
      setMembers(newMembers)
    });
  */

  return (
    <Box width="100vw" height="100vh" padding="isAuthor? 2rem : 0rem">
      {isAuthor && <GamePresentationView />}
      {!isAuthor && <GamePlayerView />}
    </Box>
  );
};

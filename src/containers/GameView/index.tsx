"use client";

import { Box } from "@cgi-learning-hub/ui";
import { FC, useEffect } from "react";

import { GamePlayerView } from "@/containers/GamePlayerView";
import { GamePresentationView } from "@/containers/GamePresentationView";
import { useGameProvider } from "@/providers/GameProvider";

export const GameView: FC = () => {
  const { isAuthor, setIsAuthor } = useGameProvider();

  /*
    ICI SERONT LES APPELS WEBSOCKETS

    socket?.on("connect") ...etc

    socket?.on("members", (newMembers: User[]) => {
      setMembers(newMembers)
    });
  */

  // TODELETE AFTER TESTING
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "a") {
        setIsAuthor(true);
      }
      if (event.key === "p") {
        setIsAuthor(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [setIsAuthor]);

  return (
    <Box width="100vw" height="100vh" padding={isAuthor ? "2rem" : "0rem"}>
      {isAuthor ? <GamePresentationView /> : <GamePlayerView />}
    </Box>
  );
};

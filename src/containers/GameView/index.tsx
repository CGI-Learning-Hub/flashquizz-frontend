"use client";

import { Box } from "@cgi-learning-hub/ui";
import { signIn, useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { FC, useEffect } from "react";

import { getHostResolver } from "@/auth.mapper";
import { CustomError } from "@/components/CustomError";
import { GamePlayerView } from "@/containers/GamePlayerView";
import { GamePresentationView } from "@/containers/GamePresentationView";
import { useGameProvider } from "@/providers/GameProvider";
import { useGetGameByCodeQuery } from "@/services/api/game";

export const GameView: FC = () => {
  const { isAuthor, setIsAuthor } = useGameProvider();
  const params = useParams();
  const { data: session } = useSession();
  const { data: game, isLoading } = useGetGameByCodeQuery(params.code as string, {
    refetchOnMountOrArgChange: true,
  });

  useEffect(() => {
    if (game) {
      setIsAuthor(game.quizz.authorId === session?.user.id);
    }
  }, [game, session]);

  if (isLoading) {
    return null;
  }

  if (!game) {
    return (
      <CustomError
        titleI18nKey="flashquizz.error.game.dont.exist"
        descriptionI18nKey="flashquizz.error.game.dont.exist.description"
      />
    );
  }

  if (!session && !game.quizz.public) {
    void signIn(getHostResolver(window.location.hostname), {
      redirect: false,
      callbackUrl: window.location.origin,
    });
    return null;
  }

  return (
    <Box width="100vw" height="100vh" padding={isAuthor ? "2rem" : "0rem"}>
      {isAuthor ? <GamePresentationView /> : <GamePlayerView />}
    </Box>
  );
};

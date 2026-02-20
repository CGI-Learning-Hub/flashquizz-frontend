"use client";

import { LoaderBackdrop } from "@cgi-learning-hub/ui";
import { signIn, useSession } from "next-auth/react";
import { FC } from "react";

import { getHostResolver } from "@/auth.mapper";
import { GamePlayerView } from "@/features/play/components/GamePlayerView";
import { GamePresentationView } from "@/features/present/components/GamePresentationView";
import { CustomError } from "@/shared/components/CustomError";
import { useGame } from "@/shared/providers/GameProvider";

export const GameView: FC = () => {
  const { game, isAuthor, isGameError } = useGame();
  const { data: session } = useSession();

  if (isGameError) {
    return (
      <CustomError
        titleI18nKey="flashquizz.error.game.dont.exist"
        descriptionI18nKey="flashquizz.error.game.dont.exist.description"
      />
    );
  }

  if (!game) {
    return <LoaderBackdrop />;
  }

  if (!session && !game.quizz.public) {
    void signIn(getHostResolver(window.location.hostname), {
      callbackUrl: window.location.href,
    });
    return null;
  }

  if (isAuthor) {
    return <GamePresentationView />;
  }

  return <GamePlayerView />;
};

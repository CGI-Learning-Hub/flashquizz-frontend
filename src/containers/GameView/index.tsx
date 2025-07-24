"use client";

import { Box } from "@cgi-learning-hub/ui";
import { signIn, useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { FC, useEffect, useRef } from "react";

import { getHostResolver } from "@/auth.mapper";
import { CustomError } from "@/components/CustomError";
import { GamePlayerView } from "@/containers/GamePlayerView";
import { GamePresentationView } from "@/containers/GamePresentationView";
import { ANONYMOUS } from "@/core/consts/const";
import { useGameProvider } from "@/providers/GameProvider";
import { useWebSocket } from "@/providers/WebsocketProvider";
import { useGetGameByCodeQuery } from "@/services/api/game";
import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";
import { IWebsocketJoinOnlyPayload, IWebsocketJoinPayload } from "@/types/websocket/responses/IWebsocketResponse";

export const GameView: FC = () => {
  const { isAuthor, setIsAuthor, setGame } = useGameProvider();
  const params = useParams();
  const { data: session } = useSession();
  const { data: game, isLoading } = useGetGameByCodeQuery(params.code as string, {
    refetchOnMountOrArgChange: true,
  });
  const { sendMessage } = useWebSocket();
  const hasJoinedRef = useRef(false);

  useEffect(() => {
    if (game) {
      setIsAuthor(game.quizz.authorId === session?.user.id);
      setGame(game);
    }
  }, [game, session]);

  const sendJoinMessage = (username: string, id?: string, externalId?: string) => {
    const joinMessage: IWebsocketJoinPayload = {
      type: IWebsocketResponseType.JOIN,
      payload: {
        username,
        ...(id && { id: id.toString() }),
        ...(externalId && { externalId }),
      },
    };

    sendMessage(JSON.stringify(joinMessage));
    hasJoinedRef.current = true;
  };

  useEffect(() => {
    if (!game || hasJoinedRef.current) {
      return;
    }

    const user = localStorage.getItem("user");
    const parsedUser = user ? (JSON.parse(user) as IWebsocketJoinOnlyPayload) : null;
    const hasValidLocalStorage = parsedUser?.code === params.code && parsedUser.id;

    if (session && isAuthor) {
      sendJoinMessage(session.user.name || ANONYMOUS, undefined, session.user.id);
    } else if (session && !game.quizz.public && game.quizz.authorId !== session.user.id) {
      const id = hasValidLocalStorage ? parsedUser.id : undefined;
      const externalId = session.user.id;

      sendJoinMessage(session.user.name || ANONYMOUS, id, externalId);
    } else if (game.quizz.public && hasValidLocalStorage) {
      sendJoinMessage(parsedUser.username || ANONYMOUS, parsedUser.id);
    }
  }, [game, session, isAuthor, params.code]);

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

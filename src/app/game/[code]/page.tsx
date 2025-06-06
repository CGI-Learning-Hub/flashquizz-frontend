import { Metadata } from "next";

import { GameView } from "@/containers/GameView";
import { METATITLE } from "@/core/consts/const";
import { GameProvider } from "@/providers/GameProvider";
import { WebSocketProvider } from "@/providers/WebsocketProvider";
import { IPageProps } from "@/types";

export const metadata: Metadata = {
  title: METATITLE,
};

export default function Game({ params }: IPageProps) {
  const { code } = params;

  return (
    <GameProvider>
      <WebSocketProvider code={code}>
        <GameView />
      </WebSocketProvider>
    </GameProvider>
  );
}

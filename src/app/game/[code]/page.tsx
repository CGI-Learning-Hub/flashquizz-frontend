import { Metadata } from "next";

import { GameView } from "@/containers/GameView";
import { METATITLE } from "@/core/consts/const";
import { GameProvider } from "@/providers/GameProvider";

export const metadata: Metadata = {
  title: METATITLE,
};

export default function Game() {
  return (
    <GameProvider>
      <GameView />
    </GameProvider>
  );
}

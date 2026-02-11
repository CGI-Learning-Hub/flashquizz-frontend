import { Metadata } from "next";

import { GameView } from "@/containers/GameView";
import { METATITLE } from "@/core/consts/const";
import { GameProvider } from "@/providers/GameProvider";

export const metadata: Metadata = {
  title: METATITLE,
};

type PageProps = {
  params: Promise<{ code: string }>;
};

export default async function Game({ params }: PageProps) {
  const { code } = await params;

  return (
    <GameProvider code={code}>
      <GameView />
    </GameProvider>
  );
}

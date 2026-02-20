import { Metadata } from "next";

import { GameView } from "@/features/lobby/components/GameView";
import { METATITLE } from "@/shared/consts";
import { GameProvider } from "@/shared/providers/GameProvider";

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

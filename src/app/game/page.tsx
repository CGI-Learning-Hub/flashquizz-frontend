import { GameView } from "@/containers/GameView";
import { GameProvider } from "@/providers/GameProvider";

export default function Game() {
  return (
    <GameProvider>
      <GameView />
    </GameProvider>
  );
}

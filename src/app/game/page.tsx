import { GameView } from "@/containers/GameView";
import { GameProvider } from "@/providers/GameProvider";
import { PlayerProvider } from "@/providers/PlayerProvider";

export default function Game() {
  return (
    <GameProvider>
      <PlayerProvider>
        <GameView />
      </PlayerProvider>
    </GameProvider>
  );
}

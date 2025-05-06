import { GameView } from "@/containers/GameView";
import { PlayerProvider } from "@/providers/PlayerProvider";

export default function Game() {
  return (
    <PlayerProvider>
      <GameView />
    </PlayerProvider>
  );
}

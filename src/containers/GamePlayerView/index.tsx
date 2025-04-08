import { useMediaQuery } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { PlayerAccess } from "@/components/Game/PlayerAccess";
import { usePlayerProvider } from "@/providers/PlayerProvider";

export const GamePlayerView: FC = () => {
  const isMobile = useMediaQuery("(max-width: 425px)");
  const { hasAccess, setHasAccess } = usePlayerProvider();
  return <>{!hasAccess && <PlayerAccess isMobile={isMobile} setAccess={setHasAccess} />}</>;
};

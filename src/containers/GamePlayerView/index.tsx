import { useMediaQuery } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { PlayerAccess } from "@/components/Game/PlayerAccess";
import { PlayerPseudo } from "@/components/Game/PlayerPseudo";
import { usePlayerProvider } from "@/providers/PlayerProvider";

export const GamePlayerView: FC = () => {
  const isMobile = useMediaQuery("(max-width: 425px)");
  const { hasAccess, setHasAccess, setHasAccessQuiz } = usePlayerProvider();
  const handleLogOut = () => {
    setHasAccess(false);
  };
  return (
    <>
      {
        !hasAccess ? (
          <PlayerAccess isMobile={isMobile} setAccess={setHasAccess} />
        ) : (
          /*TODO si quiz public ? */ <PlayerPseudo
            isMobile={isMobile}
            setAccessQuiz={setHasAccessQuiz}
            logOut={handleLogOut}
          />
        )
        /*TODO sinon rediriger vers l'authentification*/
      }
    </>
  );
};

import { useMediaQuery } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { CountDownView } from "@/components/Game/CountDownView";
//import { BeforeEachQuestion } from "@/components/Game/BeforeEachQuestion";
import { PlayerAccess } from "@/components/Game/PlayerAccess";
import { PlayerPseudo } from "@/components/Game/PlayerPseudo";
import { usePlayerProvider } from "@/providers/PlayerProvider";

export const GamePlayerView: FC = () => {
  const isMobile = useMediaQuery("(max-width: 430px)");
  const { hasAccess, setHasAccess, hasAccessQuiz, setHasAccessQuiz } = usePlayerProvider();
  const handleLogOut = () => {
    setHasAccess(false);
    setHasAccessQuiz(false);
  };
  return (
    <>
      {
        !hasAccess ? (
          <PlayerAccess isMobile={isMobile} setAccess={setHasAccess} />
        ) : /*TODO si quiz public et n'a pas de pseudo ? */
        !hasAccessQuiz ? (
          <PlayerPseudo isMobile={isMobile} setAccessQuiz={setHasAccessQuiz} logOut={handleLogOut} />
        ) : (
          //  <BeforeEachQuestion handleLogOut={handleLogOut} />
          //CountDownView à afficher si la question n'est pas une présentation et que le quizz à démarrer
          //en même temps que PresentationStartSlide
          <CountDownView isMobile={isMobile} />
        )
        /*TODO si le quizz est non public rediriger vers l'authentification*/
      }
    </>
  );
};

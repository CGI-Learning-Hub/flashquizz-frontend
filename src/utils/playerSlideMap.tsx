import { HexaColor } from "@cgi-learning-hub/ui";
import { Box, Typography } from "@mui/material";
import { ReactNode } from "react";

import { AnswersDisplay } from "@/components/game/AnswersDisplay";
import { BeforeEachQuestion } from "@/components/game/BeforeEachQuestion";
import { CountdownPlayer } from "@/components/game/CountdownPlayer";
import { PlayerPseudo } from "@/components/game/PlayerPseudo";
import { SingleQuestionDisplay } from "@/components/game/SingleQuestionDisplay";
import { HeaderPlayer } from "@/components/headers/HeaderPlayer";
import { IQuizGameState } from "@/core/enum/gameState";
import { QuestionType } from "@/core/enum/questionType";
import { IQuestion } from "@/types/model/IQuestion.model";

interface ISlideMapProps {
  isMobile: boolean;
  currentQuestion: IQuestion | null;
  handleLogoutModal: () => void;
  handleAccess: (pseudo: string, color: HexaColor) => void;
  handleLogout: () => Promise<void>;
  t: (key: string) => string;
  currentQuestionNumber?: number;
  maxQuestionSize?: number;
}

export const createPlayerSlideMap = ({
  isMobile,
  currentQuestion,
  handleLogoutModal,
  handleAccess,
  handleLogout,
  t,
  currentQuestionNumber,
  maxQuestionSize,
}: ISlideMapProps): Record<IQuizGameState, ReactNode> => {
  const isLastQuestion = currentQuestionNumber === maxQuestionSize;

  return {
    [IQuizGameState.PLAYER_ACCESS]: (
      <PlayerPseudo isMobile={isMobile} logout={handleLogoutModal} handleAccess={handleAccess} />
    ),
    [IQuizGameState.WAITING]: (
      <BeforeEachQuestion
        handleLogout={handleLogoutModal}
        i18nKeyText="flashquizz.game.players.first.message.to.wait.next.question"
      />
    ),
    [IQuizGameState.BEFORE_QUESTION]: (
      <BeforeEachQuestion
        handleLogout={handleLogoutModal}
        i18nKeyText="flashquizz.game.players.second.message.to.wait.next.question"
      />
    ),
    [IQuizGameState.COUNTDOWN]: <CountdownPlayer isMobile={isMobile} />,
    [IQuizGameState.QUESTION_DISPLAY]:
      currentQuestion?.type === QuestionType.PRESENTATION ? (
        <BeforeEachQuestion
          handleLogout={handleLogoutModal}
          i18nKeyText="flashquizz.game.players.first.message.to.wait.next.question"
        />
      ) : (
        <SingleQuestionDisplay handleLogout={handleLogoutModal} isMobile={isMobile} />
      ),
    [IQuizGameState.ANSWER_SELECTION]:
      currentQuestion?.type === QuestionType.PRESENTATION ? (
        <BeforeEachQuestion
          handleLogout={handleLogoutModal}
          i18nKeyText="flashquizz.game.players.first.message.to.wait.next.question"
        />
      ) : (
        <AnswersDisplay question={currentQuestion} logout={handleLogoutModal} />
      ),
    [IQuizGameState.DISPLAY_RESULTS]:
      currentQuestion?.type === QuestionType.PRESENTATION ? (
        <BeforeEachQuestion
          handleLogout={handleLogoutModal}
          i18nKeyText="flashquizz.game.players.first.message.to.wait.next.question"
        />
      ) : (
        <AnswersDisplay question={currentQuestion} logout={handleLogoutModal} />
      ),
    [IQuizGameState.DISPLAY_RANKING]: isLastQuestion ? (
      <HeaderPlayer handleLogout={handleLogout}>
        <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" flex="1">
          <Typography fontSize="2.8rem" textAlign="center">
            {t("flashquizz.game.players.finished.quiz")}
          </Typography>
          <Typography fontStyle="italic">{t("flashquizz.game.players.finished.quiz.exit")}</Typography>
        </Box>
      </HeaderPlayer>
    ) : (
      <BeforeEachQuestion
        handleLogout={handleLogoutModal}
        i18nKeyText="flashquizz.game.players.first.message.to.wait.next.question"
      />
    ),
    [IQuizGameState.QUIZ_ENDED]: (
      <HeaderPlayer handleLogout={handleLogout}>
        <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" flex="1">
          <Typography fontSize="2.8rem" textAlign="center">
            {t("flashquizz.game.players.finished.quiz")}
          </Typography>
          <Typography fontStyle="italic">{t("flashquizz.game.players.finished.quiz.exit")}</Typography>
        </Box>
      </HeaderPlayer>
    ),
    [IQuizGameState.STOPPED]: <Box></Box>,
  };
};

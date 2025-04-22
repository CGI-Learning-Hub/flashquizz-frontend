import { Box, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC, useState } from "react";

import { CountDown } from "@/components/CountDown";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";

import { AnswersDisplay } from "../AnswersDisplay";
import { SingleQuestionDisplay } from "../SingleQuestionDisplay";
import { FlashQuizzLogoStyle, containerCountDownPageStyle, titleQuizStyle } from "./style";
import { ICountDownViewProps } from "./types";

export const CountDownView: FC<ICountDownViewProps> = ({ isMobile, logout }) => {
  const [isNextQuestion, setIsNextQuestion] = useState<boolean>(false);
  const [showAnswers, setShowAnswers] = useState<boolean>(false);
  const handleCompleteCountDown = () => {
    setIsNextQuestion(true);
  };

  const handleCompleteReadQuestion = () => {
    setShowAnswers(true);
  };
  return (
    <>
      {!isNextQuestion ? (
        <Box sx={containerCountDownPageStyle}>
          <Box display="flex" justifyContent="space-between">
            <Stack sx={FlashQuizzLogoStyle} order={isMobile ? 0 : 1}>
              <FlashQuizzLogo color="white" />
            </Stack>
            {!isMobile && (
              <Typography sx={titleQuizStyle} color="common.white">
                {"Quiz de culture générale"} {/* TODO ADD title quiz*/}
              </Typography>
            )}
          </Box>
          <CountDown onComplete={handleCompleteCountDown} />
        </Box>
      ) : !showAnswers ? (
        <SingleQuestionDisplay handleLogout={logout} onComplete={handleCompleteReadQuestion} isMobile={isMobile} />
      ) : (
        <AnswersDisplay
          logout={logout}
          titleQuiz={"Quizz de culture générale"} /* TODO ADD title quiz*/
          showAnswers={showAnswers}
        />
      )}
    </>
  );
};

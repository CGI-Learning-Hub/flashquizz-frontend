import { Box, Typography } from "@cgi-learning-hub/ui";
import CancelIcon from "@mui/icons-material/Cancel";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { AnimatePresence, motion } from "framer-motion";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/IChoice.model";

import { getChoiceLetter } from "../utils";
import { answerStyle, iconStyle } from "./style";
import { IDisplaySelectedChoices } from "./types";

export const DisplaySelectedChoices: FC<IDisplaySelectedChoices> = ({
  isTimerFinished,
  isValidated,
  selectedChoices,
  questionType,
  choices,
}) => {
  const { t } = useTranslation();
  const findIndexChoice = (choice: IChoice): number => {
    return choices.findIndex(c => c.id === choice.id);
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}>
        <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" marginTop="5rem">
          {!isValidated && isTimerFinished ? (
            <Typography>{t("flashquizz.game.players.answer.no.answer")}</Typography>
          ) : (
            isValidated && (
              <>
                <Typography sx={answerStyle}>
                  {questionType !== QuestionType.MULTIPLE
                    ? t("flashquizz.game.players.answer.your.answer")
                    : t("flashquizz.game.players.answer.your.answers")}
                </Typography>
                {selectedChoices.map(choice => {
                  const originalIndex = findIndexChoice(choice);
                  return (
                    <Typography key={choice.id} fontSize="1.2rem" align="center" fontWeight={500} sx={answerStyle}>
                      {choice.title}
                      <Box component="span" sx={{ whiteSpace: "nowrap" }}>
                        {questionType !== QuestionType.BOOLEAN &&
                          ` (${t("flashquizz.game.players.answer")}${getChoiceLetter(questionType, originalIndex)})`}
                      </Box>
                      {questionType === QuestionType.MULTIPLE &&
                        isTimerFinished &&
                        (choice.isCorrect ? (
                          <CheckCircleOutlineIcon sx={{ marginLeft: "1rem" }} color="success" />
                        ) : (
                          <CancelIcon sx={{ marginLeft: "1rem" }} color="error" />
                        ))}
                    </Typography>
                  );
                })}
                {questionType !== QuestionType.MULTIPLE &&
                  isTimerFinished &&
                  (selectedChoices[0].isCorrect ? (
                    <>
                      <CheckCircleOutlineIcon sx={iconStyle} color="success" />
                      <Typography fontSize="1.2rem" fontStyle="italic">
                        {t("flashquizz.game.players.answer.correct.answer")}
                      </Typography>
                    </>
                  ) : (
                    <>
                      <CancelIcon sx={iconStyle} color="error" />
                      <Typography fontSize="1.2rem" fontStyle="italic">
                        {t("flashquizz.game.players.answer.wrong.answer")}
                      </Typography>
                    </>
                  ))}
              </>
            )
          )}
        </Box>
      </motion.div>
    </AnimatePresence>
  );
};

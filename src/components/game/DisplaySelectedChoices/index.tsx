import { Box, Typography } from "@cgi-learning-hub/ui";
import CancelIcon from "@mui/icons-material/Cancel";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { AnimatePresence, motion } from "framer-motion";
import { FC, useMemo } from "react";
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
  currentQuestion,
}) => {
  const { t } = useTranslation();

  const selectedChoiceObjects = useMemo<IChoice[]>(
    () =>
      Array.isArray(choices)
        ? selectedChoices.map(id => choices.find(c => c.id === id)).filter((c): c is IChoice => c != null)
        : [],
    [selectedChoices, choices],
  );

  const indexById = useMemo(
    () => new Map((Array.isArray(choices) ? choices : []).map((c, i) => [c.id, i] as const)),
    [choices],
  );

  if (!choices || choices.length === 0) {
    return null;
  }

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

                {selectedChoiceObjects.map(choice => (
                  <Typography key={choice.id} fontSize="1.2rem" align="center" fontWeight={500} sx={answerStyle}>
                    {choice.title}
                    <Box component="span" sx={{ whiteSpace: "nowrap" }}>
                      {questionType !== QuestionType.BOOLEAN &&
                        ` (${t("flashquizz.game.players.answer")}${getChoiceLetter(questionType, indexById.get(choice.id) ?? 0)})`}
                    </Box>
                    {questionType === QuestionType.MULTIPLE &&
                      isTimerFinished &&
                      !currentQuestion?.poll &&
                      typeof choice.isCorrect === "boolean" &&
                      (choice.isCorrect ? (
                        <CheckCircleOutlineIcon sx={{ marginLeft: "1rem" }} color="success" />
                      ) : (
                        <CancelIcon sx={{ marginLeft: "1rem" }} color="error" />
                      ))}
                  </Typography>
                ))}

                {questionType !== QuestionType.MULTIPLE &&
                  isTimerFinished &&
                  !currentQuestion?.poll &&
                  selectedChoiceObjects[0] &&
                  typeof selectedChoiceObjects[0].isCorrect === "boolean" && (
                    <>
                      {selectedChoiceObjects[0].isCorrect ? (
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
                      )}
                    </>
                  )}
              </>
            )
          )}
        </Box>
      </motion.div>
    </AnimatePresence>
  );
};

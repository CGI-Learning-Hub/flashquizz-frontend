import { Box, Button } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { ActionBarListContainer, ActionBarWrapper } from "./style";
import { IQuizzActionBarProps } from "./types";

export const QuizzActionBar: FC<IQuizzActionBarProps> = ({ selectedTab, selectedQuizzes, actions }) => {
  const { t } = useTranslation();

  return (
    <Box sx={ActionBarWrapper}>
      <ActionBarListContainer>
        {selectedTab.name === "flashquizz.home.tabs.myquizz" && (
          <>
            {selectedQuizzes.length === 1 && (
              <>
                <Button color="primary" sx={{ color: "common.white" }} onClick={actions.open}>
                  {t("flashquizz.open")}
                </Button>
                <Button color="primary" sx={{ color: "common.white" }} onClick={actions.edit}>
                  {t("flashquizz.property")}
                </Button>
              </>
            )}
            <Button color="primary" sx={{ color: "common.white" }} onClick={actions.duplicate}>
              {t("flashquizz.duplicate")}
            </Button>
            <Button color="primary" sx={{ color: "common.white" }} onClick={actions.moveTrash}>
              {t("flashquizz.delete")}
            </Button>
          </>
        )}
        {selectedTab.name === "flashquizz.home.tabs.bin" && (
          <>
            <Button color="primary" sx={{ color: "common.white" }} onClick={actions.restore}>
              {t("flashquizz.restore")}
            </Button>
            <Button color="primary" sx={{ color: "common.white" }} onClick={actions.deleteQuizz}>
              {t("flashquizz.delete")}
            </Button>
          </>
        )}
      </ActionBarListContainer>
    </Box>
  );
};

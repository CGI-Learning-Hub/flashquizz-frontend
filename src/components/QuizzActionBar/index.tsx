import { Button } from "@cgi-learning-hub/ui";
import { Box } from "@mui/material";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { CreateQuizzModal } from "@/components/modals/CreateQuizzModal";

import { ActionBarListContainer, ActionBarWrapper } from "./style";
import { QuizzActionBarProps } from "./types";

export const QuizzActionBar: FC<QuizzActionBarProps> = ({
  selectedTab,
  quizzSelected,
  modalOpen,
  setModalOpen,
  actions,
}) => {
  const { t } = useTranslation();

  return (
    <Box sx={ActionBarWrapper}>
      <ActionBarListContainer>
        {selectedTab.name === "flashquizz.home.tabs.myquizz" && (
          <>
            {quizzSelected.length === 1 && (
              <>
                <Button color="primary" sx={{ color: "common.white" }}>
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
      <CreateQuizzModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={() => {}} />
    </Box>
  );
};

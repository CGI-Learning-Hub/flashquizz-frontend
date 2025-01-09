import { Box } from "@mui/material";
import { Button } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { ActionBarListContainer, ActionBarWrapper } from "./style";
import { CreateQuizzModal } from "@/components/modals/CreateQuizzModal";
import { QuizzActionBarProps } from "./types";

export const QuizzActionBar: FC<QuizzActionBarProps> = ({
  selectedTab,
  quizzSelected,
  modalOpen,
  modalQuizz,
  setModalOpen,
  actions,
}) => {
  return (
    <Box sx={ActionBarWrapper}>
      <ActionBarListContainer>
        {selectedTab.name === "flashquizz.home.tabs.myquizz" && (
          <>
            {quizzSelected.length === 1 && (
              <>
                <Button color="primary" sx={{ color: "common.white" }}>
                  Ouvrir
                </Button>
                <Button color="primary" sx={{ color: "common.white" }} onClick={actions.edit}>
                  Propriétés
                </Button>
              </>
            )}
            <Button color="primary" sx={{ color: "common.white" }} onClick={actions.duplicate}>
              Dupliquer
            </Button>
            <Button color="primary" sx={{ color: "common.white" }} onClick={actions.moveTrash}>
              Supprimer
            </Button>
          </>
        )}
        {selectedTab.name === "flashquizz.home.tabs.bin" && (
          <>
            <Button color="primary" sx={{ color: "common.white" }} onClick={actions.restore}>
              Restaurer
            </Button>
            <Button color="primary" sx={{ color: "common.white" }} onClick={actions.deleteQuizz}>
              Supprimer
            </Button>
          </>
        )}
      </ActionBarListContainer>
      <CreateQuizzModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={() => {}} quizz={modalQuizz} />
    </Box>
  );
};

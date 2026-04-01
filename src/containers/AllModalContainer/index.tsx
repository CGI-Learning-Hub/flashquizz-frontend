import { FC } from "react";

import { ChooseTemplateModal } from "@/components/modals/ChooseTemplateModal";
import { CreateQuizzModal } from "@/components/modals/CreateQuizzModal";
import { DeleteQuestionModal } from "@/components/modals/DeleteQuestionModal";
import { DeleteQuizzModal } from "@/components/modals/DeleteQuizzModal";
import { MoveTrashQuizzModal } from "@/components/modals/MoveTrashQuizzModal";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/enums";

export const AllModalContainer: FC = () => {
  const { closeModal, activeModal } = useModalProvider();
  return (
    <>
      <ChooseTemplateModal onClose={closeModal} open={activeModal === ModalEnum.CHOOSE_TEMPLATE} />
      <CreateQuizzModal
        onClose={closeModal}
        open={activeModal === ModalEnum.CREATE_QUIZZ || activeModal === ModalEnum.EDIT_QUIZZ}
      />
      <DeleteQuizzModal onClose={closeModal} open={activeModal === ModalEnum.DELETE_QUIZZ} />
      <MoveTrashQuizzModal onClose={closeModal} open={activeModal === ModalEnum.MOVE_TRASH} />
      {activeModal === ModalEnum.DELETE_QUESTION && <DeleteQuestionModal onClose={closeModal} open />}
    </>
  );
};

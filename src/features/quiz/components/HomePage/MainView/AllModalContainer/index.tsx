import { FC } from "react";

import { useModalProvider } from "@/features/quiz/providers/ModalProvider";
import { ModalEnum } from "@/features/quiz/providers/ModalProvider/enums";

import { CreateQuizzModal } from "./CreateQuizzModal";
import { DeleteQuestionModal } from "./DeleteQuestionModal";
import { DeleteQuizzModal } from "./DeleteQuizzModal";
import { MoveTrashQuizzModal } from "./MoveTrashQuizzModal";

export const AllModalContainer: FC = () => {
  const { closeModal, activeModal } = useModalProvider();
  return (
    <>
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

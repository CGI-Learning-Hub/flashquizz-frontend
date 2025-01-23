export interface ModalProviderContextType {
  openModal: (type: ModalEnum) => void;
  closeModal: () => void;
  activeModal: ModalEnum | null;
}

export enum ModalEnum {
  CREATE_QUIZZ = "createQuizz",
  MOVE_TRASH = "moveTrash",
  DELETE_QUIZZ = "deleteQuizz",
}

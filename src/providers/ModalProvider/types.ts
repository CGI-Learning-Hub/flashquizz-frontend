export interface ModalProviderContextType {
  openModal: (type: ModalEnum) => void;
  closeModal: () => void;
  activeModal: ModalEnum | null;
}

export enum ModalEnum {
  CREATE_QUIZZ = "createQuizz",
  EDIT_QUIZZ = "editQuizz",
  MOVE_TRASH = "moveTrash",
  DELETE_QUIZZ = "deleteQuizz",
  ADD_ZONE = "addZone",
  DELETE_QUESTION = "deleteQuestion",
  CHANGE_QUESTION_TYPE = "changeQuestionType",
}

import { ModalEnum } from "./enums";

export interface IModalProviderContextType {
  openModal: (type: ModalEnum) => void;
  closeModal: () => void;
  activeModal: ModalEnum | null;
}

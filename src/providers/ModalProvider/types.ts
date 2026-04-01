import { ModalEnum } from "./enums";

export interface IModalProviderContextType {
  selectedTemplateId: number | null;
  selectedTemplateName: string | null;
  openModal: (type: ModalEnum, templateId?: number, templateName?: string) => void;
  closeModal: () => void;
  activeModal: ModalEnum | null;
}

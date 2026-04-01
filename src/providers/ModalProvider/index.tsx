import { createContext, useContext, useMemo, useState } from "react";

import { ModalEnum } from "./enums";
import { IModalProviderContextType } from "./types";

const ModalContext = createContext<IModalProviderContextType | undefined>(undefined);

export const useModalProvider = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModalProvider must be used within a ModalProvider");
  }
  return context;
};

export const ModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeModal, setActiveModal] = useState<ModalEnum | null>(null);
  const [selectedTemplateId, setSelectedTemplateId] = useState<number | null>(null);
  const [selectedTemplateName, setSelectedTemplateName] = useState<string | null>(null);

  const openModal = (type: ModalEnum, templateId?: number, templateName?: string) => {
    setActiveModal(type);
    if (templateId !== undefined) setSelectedTemplateId(templateId);
    if (templateName !== undefined) setSelectedTemplateName(templateName);
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedTemplateId(null);
    setSelectedTemplateName(null);
  };

  const value = useMemo<IModalProviderContextType>(
    () => ({
      activeModal,
      openModal,
      closeModal,
      selectedTemplateId,
      selectedTemplateName,
    }),
    [activeModal, selectedTemplateId, selectedTemplateName],
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
};

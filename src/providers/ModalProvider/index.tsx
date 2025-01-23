import { createContext, useContext, useMemo, useState } from "react";

import { ModalEnum, ModalProviderContextType } from "./types";

const ModalContext = createContext<ModalProviderContextType | undefined>(undefined);

export const useModalProvider = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModalProvider must be used within a ModalProvider");
  }
  return context;
};

export const ModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeModal, setActiveModal] = useState<ModalEnum | null>(null);

  const openModal = (type: ModalEnum) => setActiveModal(type);

  const closeModal = () => setActiveModal(null);

  const value = useMemo<ModalProviderContextType>(
    () => ({
      activeModal,
      openModal,
      closeModal,
    }),
    [activeModal],
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
};

import { Box, Drawer, IconButton } from "@cgi-learning-hub/ui";
import CloseIcon from "@mui/icons-material/Close";
import React, { FC, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { flexEndBoxStyle } from "@/core/style/boxStyles";

import { SidebarStyle } from "./style";
import { SidebarProps } from "./types";

export const Sidebar: FC<SidebarProps> = ({ open, onClose, children }) => {
  const { t } = useTranslation();

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // accessibility
  useEffect(() => {
    if (open && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [open]);

  const sidebarHandleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      onClose();
    }
  };

  return (
    <Drawer anchor="left" open={open} onClose={onClose} onKeyDown={sidebarHandleKeyDown}>
      <Box sx={SidebarStyle} component="nav" role="navigation" aria-label={t("Sidebar Navigation")}>
        <Box sx={flexEndBoxStyle}>
          <IconButton onClick={onClose} aria-label={t("Close sidebar")} ref={closeButtonRef}>
            <CloseIcon />
          </IconButton>
        </Box>
        {children}
      </Box>
    </Drawer>
  );
};

import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Id, toast } from "react-toastify";

import { MAX_RECONNECT_ATTEMPTS } from ".";
import { ConnectionStatus } from "./types";

export const useReconnectToast = (connectionStatus: ConnectionStatus) => {
  const { t } = useTranslation();
  const id = useRef<Id | null>(null);

  useEffect(() => {
    if (connectionStatus.startsWith("reconnecting_")) {
      const attemptNumber = parseInt(connectionStatus.split("_")[1]);

      if (!id.current) {
        id.current = toast.loading(
          t("flashquizz.game.reconnecting", { current: attemptNumber, total: MAX_RECONNECT_ATTEMPTS }),
        );
      } else {
        toast.update(id.current, {
          render: t("flashquizz.game.reconnecting", { current: attemptNumber, total: MAX_RECONNECT_ATTEMPTS }),
        });
      }
    } else {
      toast.dismiss(id.current as Id);
      id.current = null;
    }
  }, [connectionStatus]);
};

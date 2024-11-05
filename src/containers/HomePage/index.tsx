"use client";

import { FC } from "react";
import { useTranslation } from "react-i18next";

import { Example } from "@/components/Example/Example";

export const HomePage: FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <Example></Example>
      {t("flashquizz.hello")}
    </div>
  );
};

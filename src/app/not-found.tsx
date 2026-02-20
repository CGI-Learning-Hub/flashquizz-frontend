"use client";

import { CustomError } from "@/shared/components/CustomError";

export default function NotFound() {
  return (
    <CustomError
      titleI18nKey="flashquizz.error.page.not.found"
      descriptionI18nKey="flashquizz.error.page.not.found.description"
    />
  );
}

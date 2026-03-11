"use client";

import { ReactNode } from "react";

import { ROLE } from "@/core/enum/role";
import { RestrictedAccessLayout } from "@/layouts/RestrictedAccessLayout";
import { ModalProvider } from "@/providers/ModalProvider";
import { QuizzProvider } from "@/providers/QuizzProvider";
import { QuizzSelectedProvider } from "@/providers/QuizzSelectedProvider";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <RestrictedAccessLayout allowedRoles={[ROLE.QUIZZ_GESTION]}>
      <QuizzProvider>
        <QuizzSelectedProvider>
          <ModalProvider>{children}</ModalProvider>
        </QuizzSelectedProvider>
      </QuizzProvider>
    </RestrictedAccessLayout>
  );
}

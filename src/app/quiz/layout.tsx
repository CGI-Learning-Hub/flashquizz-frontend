"use client";

import { ReactNode } from "react";

import { ModalProvider } from "@/features/quiz/providers/ModalProvider";
import { QuizzProvider } from "@/features/quiz/providers/QuizzProvider";
import { QuizzSelectedProvider } from "@/features/quiz/providers/QuizzSelectedProvider";
import { ROLE } from "@/shared/enums/role";
import { RestrictedAccessLayout } from "@/shared/layouts/RestrictedAccessLayout";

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

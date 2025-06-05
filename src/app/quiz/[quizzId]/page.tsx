import { Metadata } from "next";

import { QuizzPage } from "@/containers/QuizzPage";
import { METATITLE } from "@/core/consts/const";
import { ROLE } from "@/core/enum/role";
import { RestrictedAccessLayout } from "@/layouts/RestrictedAccessLayout";

export const metadata: Metadata = {
  title: METATITLE,
};

export default function Quizz() {
  return (
    <RestrictedAccessLayout allowedRoles={[ROLE.QUIZZ_GESTION]}>
      <QuizzPage />
    </RestrictedAccessLayout>
  );
}

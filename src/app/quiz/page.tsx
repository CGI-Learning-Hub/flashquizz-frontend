import { Metadata } from "next";

import { HomePage } from "@/containers/HomePage";
import { QuizzActionBarContainer } from "@/containers/QuizzActionBarContainer";
import { METATITLE } from "@/core/consts/const";
import { ROLE } from "@/core/enum/role";
import { RestrictedAccessLayout } from "@/layouts/RestrictedAccessLayout";

export const metadata: Metadata = {
  title: METATITLE,
};

export default function Quiz() {
  return (
    <RestrictedAccessLayout allowedRoles={[ROLE.QUIZZ_GESTION]}>
      <HomePage />
      <QuizzActionBarContainer />
    </RestrictedAccessLayout>
  );
}

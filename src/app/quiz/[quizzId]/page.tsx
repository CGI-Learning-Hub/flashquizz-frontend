import { Metadata } from "next";

import { QuizzPage } from "@/features/quiz/components/QuizzPage";
import { METATITLE } from "@/shared/consts";

export const metadata: Metadata = {
  title: METATITLE,
};

export default function Quizz() {
  return <QuizzPage />;
}

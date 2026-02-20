import { Metadata } from "next";

import { HomePage } from "@/features/quiz/components/HomePage";
import { QuizzActionBarContainer } from "@/features/quiz/components/QuizzActionBarContainer";
import { METATITLE } from "@/shared/consts";

export const metadata: Metadata = {
  title: METATITLE,
};

export default function Quiz() {
  return (
    <>
      <HomePage />
      <QuizzActionBarContainer />
    </>
  );
}

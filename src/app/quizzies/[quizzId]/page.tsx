/* eslint-disable @typescript-eslint/await-thenable */
import { Metadata } from "next";

import { QuizzPage } from "@/containers/QuizzPage";
import { METATITLE } from "@/core/const";

export const metadata: Metadata = {
  title: `${METATITLE}`,
};

export default function Quizz() {
  return <QuizzPage />;
}

/* eslint-disable @typescript-eslint/await-thenable */
import { Metadata } from "next";

import { QuizzPage } from "@/containers/QuizzPage";
import { METATITLE } from "@/core/const";

import { QuizzProps } from "./types";

export const metadata: Metadata = {
  title: `${METATITLE}`,
};

export default function Quizz({ params }: QuizzProps) {
  const id = params.quizzId;
  return <QuizzPage quizzId={id} />;
}

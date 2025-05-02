import { Metadata } from "next";

import { HomePage } from "@/containers/HomePage";
import { QuizzActionBarContainer } from "@/containers/QuizzActionBarContainer";
import { METATITLE } from "@/core/consts/const";

export const metadata: Metadata = {
  title: METATITLE,
};

export default function Home() {
  return (
    <>
      <HomePage />
      <QuizzActionBarContainer />
    </>
  );
}

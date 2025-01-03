import { Metadata } from "next";

import { HomePage } from "@/containers/HomePage";
import { METATITLE } from "@/core/const";
import { QuizzActionBar } from "@/components/QuizzActionBar";

export const metadata: Metadata = {
  title: `${METATITLE}`,
};

export default function Home() {
  return (
    <>
      <HomePage />
      <QuizzActionBar />
    </>
  );
}

import { Metadata } from "next";

import { QuizzActionBar } from "@/components/QuizzActionBar";
import { HomePage } from "@/containers/HomePage";
import { METATITLE } from "@/core/const";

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

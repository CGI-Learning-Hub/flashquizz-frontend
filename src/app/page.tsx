import { Metadata } from "next";

import HomeContainer from "@/features/lobby/components/HomeContainer";

export const metadata: Metadata = {
  title: "FlashQuizz",
};

export default function Page() {
  return <HomeContainer />;
}

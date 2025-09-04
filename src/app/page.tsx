import { Metadata } from "next";

import HomeContainer from "@/containers/HomeContainer";

export const metadata: Metadata = {
  title: "Flashquizz",
};

export default function Page() {
  return <HomeContainer />;
}

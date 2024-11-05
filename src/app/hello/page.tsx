import { Metadata } from "next";

import { METATITLE } from "@/core/const";

export const metadata: Metadata = {
  title: `${METATITLE}`,
};

export default function Hello() {
  return (
    <>
      <div>Hellooooo</div>
    </>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

import { PlayerAccess } from "@/components/game/PlayerAccess";

export default function HomeContainer() {
  const router = useRouter();

  const handleValidate = (code: string) => {
    if (code) {
      router.push(`/game/${code}`);
    } else {
      toast.error("flashquizz.error.codeRequired");
    }
  };

  return <PlayerAccess handleValidate={handleValidate} />;
}

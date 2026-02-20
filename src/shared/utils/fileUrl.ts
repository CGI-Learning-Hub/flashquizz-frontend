import { BASE_URL } from "@/shared/consts";

export const fileUrl = (fileName: string | null) => {
  if (!fileName) return undefined;
  return (BASE_URL ?? "") + "/files/" + fileName;
};

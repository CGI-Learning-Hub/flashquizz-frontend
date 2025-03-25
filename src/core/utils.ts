export const fileUrl = (fileName: string) => {
  return process.env.NEXT_PUBLIC_API_SERVER + "/files/" + fileName;
};

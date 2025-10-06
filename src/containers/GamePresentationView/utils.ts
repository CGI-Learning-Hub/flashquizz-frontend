export const handleBeforeUnload = (e: BeforeUnloadEvent) => {
  e.preventDefault();
  //pour chrome
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  e.returnValue = "";
  return "";
};

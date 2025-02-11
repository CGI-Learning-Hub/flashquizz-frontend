import { FC } from "react";

import { useEnvironment } from "@/providers/EnvironmentProvider";

import { HeaderWrapper, Img, ImgWrapper } from "./style";
import { HeaderProps } from "./types";

export const Header: FC<HeaderProps> = () => {
  const environment = useEnvironment();

  return (
    <HeaderWrapper headerColor={environment.headerColor}>
      <ImgWrapper>{environment.logo && <Img src={environment.logo} alt="Logo" />}</ImgWrapper>
    </HeaderWrapper>
  );
};

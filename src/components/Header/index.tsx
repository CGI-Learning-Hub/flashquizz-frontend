import { FC } from "react";

import { HeaderWrapper, Img, ImgWrapper } from "./style";
import { HeaderProps } from "./types";

export const Header: FC<HeaderProps> = ({ logo, headerColor }) => {
  return (
    <HeaderWrapper headerColor={headerColor}>
      <ImgWrapper>{logo && <Img src={logo} alt="Logo" />}</ImgWrapper>
    </HeaderWrapper>
  );
};

import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";

import { useEnvironment } from "@/providers/EnvironmentProvider";

import { HeaderImgContainer, HeaderWrapper, Img, ImgWrapper } from "./style";
import { HeaderProps } from "./types";

export const Header: FC<HeaderProps> = () => {
  const environment = useEnvironment();

  return (
    <HeaderWrapper headerColor={environment.headerColor}>
      <Box sx={HeaderImgContainer}>
        <ImgWrapper>{environment.logo && <Img src={environment.logo} alt="Logo" />}</ImgWrapper>
      </Box>
    </HeaderWrapper>
  );
};

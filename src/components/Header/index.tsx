import { FC, useEffect, useState } from "react";

import { HeaderWrapper, Img, ImgWrapper } from "./style";
import { ApiResponse, HeaderProps } from "./types";

export const Header: FC<HeaderProps> = () => {
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/images")
      .then(response => response.json())
      .then((data: ApiResponse) => {
        if ("error" in data) {
          return;
        }
        setImages(data);
      })
      .catch(error => console.error("Erreur de récupération des images:", error));
  }, []);

  return (
    <HeaderWrapper>
      {images &&
        images?.map((item: string, index: number) => (
          <ImgWrapper key={`header-item-${index + Date.now()}`}>
            <Img src={`/images/${process.env.NEXT_PUBLIC_THEME}/${item}`} alt={`Header image ${index}`} />
          </ImgWrapper>
        ))}
    </HeaderWrapper>
  );
};

import { botttsNeutral } from "@dicebear/collection";
import { createAvatar } from "@dicebear/core";
import { FC, useMemo } from "react";

import { CustomAvatarWrapper, borderRadiusMap, sizeMap } from "./style";
import { ICustomAvatarProps } from "./types";

export const CustomAvatar: FC<ICustomAvatarProps> = ({ color, eyes, mouth, size = "md" }) => {
  const pixelSize = useMemo(() => sizeMap[size], [size]);
  const borderRadiusSize = useMemo(() => borderRadiusMap[size], [size]);

  const avatarDataUri = useMemo(() => {
    return createAvatar(botttsNeutral, {
      seed: "default",
      backgroundColor: [color.replace("#", "")],
      eyes: [eyes],
      mouth: [mouth],
      size: pixelSize,
    }).toDataUri();
  }, [color, eyes, mouth, pixelSize]);

  return (
    <CustomAvatarWrapper
      src={avatarDataUri}
      alt="Avatar"
      pixelSize={pixelSize}
      bgColor={color}
      borderRadiusSize={borderRadiusSize}
    />
  );
};

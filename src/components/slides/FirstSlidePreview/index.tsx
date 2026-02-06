import { EllipsisWithTooltip, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { CodeCard } from "@/components/CodeCard";
import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { FlashquizzColor } from "@/core/style/colors";

import { IFirstSlidePreviewProps } from "./types";

export const FirstSlidePreview: FC<IFirstSlidePreviewProps> = ({ title }) => {
  const { t } = useTranslation();

  return (
    <Stack sx={{ width: "55%", height: "100%" }}>
      <Stack direction="row" alignItems="flex-end" spacing="1.2cqw">
        <FlashQuizzLogo width="7cqw" />
        <Typography component="h2" fontSize="2.4cqw" color={FlashquizzColor.DEFAULT}>
          {METATITLE}
        </Typography>
      </Stack>
      <Stack flex={1} justifyContent="space-evenly" sx={{ margin: "0 3.4cqw" }}>
        <EllipsisWithTooltip
          slotProps={{
            text: {
              whiteSpace: "wrap",
              lineHeight: "1.1",
              fontSize: "2.8cqw",
              display: "-webkit-box",
              sx: {
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
              },
            },
            tooltip: {
              placement: "bottom",
              arrow: true,
            },
          }}>
          {title}
        </EllipsisWithTooltip>
        <CodeCard isPreview isPresentation={false} />
        <Typography fontStyle="italic" fontSize="1.4cqw">
          {t("flashquizz.first.slide.text")}
        </Typography>
      </Stack>
      <BackgroundSlide style={{ borderRadius: "0 4px 4px 0" }} />
    </Stack>
  );
};

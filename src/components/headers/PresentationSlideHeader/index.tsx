import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { IPresentationSlideHeaderProps } from "@/components/headers/PresentationSlideHeader/types";

export const PresentationSlideHeader: FC<IPresentationSlideHeaderProps> = ({
  logoSize,
  headerTitleFontSize,
  headerTextFontSize,
}) => {
  const { t } = useTranslation();
  // const { members } = useGameProvider(); // TODO a implementer quand la game sera mise en place

  return (
    <Box width="100%" padding="1rem" display="flex" justifyContent="space-between" alignItems="center">
      <Box display="flex" alignItems="center">
        <FlashQuizzLogo width={logoSize} height={logoSize} />
        {/* TODO a implementer quand la game sera mise en place */}
        <Typography marginLeft="1rem" fontSize={headerTitleFontSize}>
          {"Quizz de culture générale"}
        </Typography>
      </Box>
      <Typography fontSize={headerTextFontSize} color="text.secondary">
        {`${t("flashquizz.game.players")} : ${Math.floor(Math.random() * 30) + 1}`}
      </Typography>
      {/* TODO a implementer quand la game sera mise en place */}
      {/* <Typography>{`${t("flashquizz.game.players")} : ${members.length}`}</Typography> */}
    </Box>
  );
};

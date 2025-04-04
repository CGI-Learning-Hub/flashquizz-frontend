import { Box, EmptyState, Link } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { Header } from "@/components/headers/Header";
import { EmptyState404 } from "@/components/SVG/EmptyState404";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";

import { customErrorWrapper, linkStyle } from "./style";
import { CustomErrorProps } from "./types";

export const CustomError: FC<CustomErrorProps> = ({
  titleI18nKey = "flashquizz.error.page.not.found",
  descriptionI18nKey = "flashquizz.error.page.not.found.description",
}) => {
  const { t } = useTranslation();
  return (
    <Box sx={customErrorWrapper}>
      <Header />
      <Box display="flex" position="relative" flex={1}>
        <Link href="/" sx={linkStyle}>
          <FlashQuizzLogo width="4rem" height="4rem" />
        </Link>
        <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" padding="2rem" flex={1}>
          <EmptyState
            image={<EmptyState404 />}
            title={t(titleI18nKey)}
            description={t(descriptionI18nKey)}
            color="primary.main"
          />
        </Box>
      </Box>
    </Box>
  );
};

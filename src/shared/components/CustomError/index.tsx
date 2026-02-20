import { Box, EmptyState, Link } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { Header } from "@/features/quiz/components/Header";
import { EmptyState404 } from "@/shared/components/SVG/EmptyState404";
import { FlashQuizzLogo } from "@/shared/components/SVG/FlashQuizzLogo";

import { customErrorWrapper, linkStyle } from "./style";
import { ICustomErrorProps } from "./types";

export const CustomError: FC<ICustomErrorProps> = ({ titleI18nKey, descriptionI18nKey }) => {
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
            description={descriptionI18nKey && t(descriptionI18nKey)}
            slotProps={{
              title: {
                component: "h1",
                fontWeight: 400,
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

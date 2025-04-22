import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { EmptyStateFlashquizz } from "../SVG/EmptyStateFlashquizz";
import { EmptyStateWrapper } from "./style";
import { IEmptyStateProps } from "./types";

export const EmptyState: FC<IEmptyStateProps> = ({ title, description }) => {
  const { t } = useTranslation();
  return (
    <EmptyStateWrapper>
      <Box width="26%" color="primary.main">
        <EmptyStateFlashquizz />
      </Box>
      <Box component="span" sx={{ padding: "1.5rem" }}>
        {<p>{t(title)}</p>}
        {description && <p>{t(description)}</p>}
      </Box>
    </EmptyStateWrapper>
  );
};

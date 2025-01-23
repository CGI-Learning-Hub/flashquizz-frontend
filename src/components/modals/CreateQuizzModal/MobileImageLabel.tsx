import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

export const MobileLabel: FC = () => {
  const { t } = useTranslation();
  return (
    <Typography textAlign="center" fontSize="14px" color="grey.darker">
      <Box component="span" fontWeight="bold">
        {t("flashquizz.modal.label.image.1")}
      </Box>{" "}
      {t("flashquizz.modal.label.image.2")}
    </Typography>
  );
};

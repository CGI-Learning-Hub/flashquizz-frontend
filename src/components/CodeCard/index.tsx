import { Card, Stack, Typography } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";
import QRCode from "react-qr-code";

import { CodeCardProps } from "./types";

export const CodeCard: FC<CodeCardProps> = ({ isPresentation, isPreview, code }) => {
  const { t } = useTranslation();
  const qrCodeValue = `${window.location.hostname}/game/${code}`;

  return (
    <Card elevation={4} sx={{ width: "37cqw", padding: "2.6cqw 3.3cqw" }}>
      <Stack direction="row" alignItems="center" spacing="2.2cqw">
        <Typography
          fontSize="3.4cqw"
          color="secondary.main"
          sx={{
            whiteSpace: "nowrap",
            overflow: "visible",
          }}>
          {t("flashquizz.first.slide.code")}
          {isPresentation ? ` ${code}` : null}
        </Typography>
        {!isPresentation ? (
          <Typography fontSize="1.4cqw" color="textSecondary">
            {t("flashquizz.first.slide.text.generate.code")}
          </Typography>
        ) : null}
      </Stack>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        spacing="2.2cqw"
        sx={{ marginTop: "1.2cqw" }}>
        <Typography fontSize="1.4cqw" color="secondary.main">
          {window.location.hostname}
        </Typography>
        {!isPreview && <QRCode value={qrCodeValue} style={{ width: "5.7cqw", height: "5.7cqw" }} />}
      </Stack>
    </Card>
  );
};

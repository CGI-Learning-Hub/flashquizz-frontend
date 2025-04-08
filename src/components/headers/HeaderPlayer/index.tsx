import { Box, Button, Stack, Typography } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { METATITLE } from "@/core/const";
import { spaceBetweenBoxStyle } from "@/core/style/boxStyles";
import { FlashquizzColor } from "@/core/style/colors";

import { FlashQuizzLogo } from "../../SVG/FlashQuizzLogo";
import { HeaderPlayerProps } from "./types";

export const HeaderPlayer: FC<HeaderPlayerProps> = ({ handleLogOut }) => {
  const { t } = useTranslation();
  return (
    <Box sx={spaceBetweenBoxStyle} gap="1rem" zIndex={1}>
      <Stack display="flex" height="5rem">
        <FlashQuizzLogo />
      </Stack>
      <Typography component="h1" fontSize="4rem" width="100%" color={FlashquizzColor.DEFAULT}>
        {METATITLE}
      </Typography>
      <Button
        color="primary"
        onClick={() => {
          handleLogOut();
        }}
        sx={{ fontSize: "1.75rem" }}
        variant="text"
        startIcon={<LogoutIcon style={{ fontSize: "2rem" }} />}>
        {t("flashquizz.game.players.log.out")}
      </Button>
    </Box>
  );
};

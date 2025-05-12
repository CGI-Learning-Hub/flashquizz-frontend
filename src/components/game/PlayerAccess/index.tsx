import { Box, Button, TextField, Typography } from "@cgi-learning-hub/ui";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";

import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { FlashquizzColor } from "@/core/style/colors";

import { IPlayerAccessProps } from "./types";

export const PlayerAccess: FC<IPlayerAccessProps> = ({ isMobile, setAccess }) => {
  const [code, setCode] = useState<string>("");
  const { t } = useTranslation();
  const handleClick = () => {
    setAccess(true);
  };
  return (
    <Box
      display="flex"
      flexDirection="column"
      height="100%"
      width={isMobile ? "100%" : "60%"}
      justifyContent="center"
      gap="3rem"
      alignItems="center">
      <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center">
        <FlashQuizzLogo width="40%" height="40%" />
        <Typography
          fontFamily="Comfortaa"
          component="h1"
          fontSize={{ xs: 25, sm: 50, md: 75 }}
          color={FlashquizzColor.DEFAULT}>
          {METATITLE}
        </Typography>
      </Box>
      <Box
        display="flex"
        justifyContent="center"
        gap="2rem"
        flexDirection={isMobile ? "column" : "row"}
        alignItems={isMobile ? "center" : undefined}>
        <TextField
          sx={{ width: "fit-content" }}
          color="primary"
          variant="outlined"
          label={t("flashquizz.game.players.access.code")}
          slotProps={{
            input: {
              placeholder: t("flashquizz.game.players.code.example"),
            },
            inputLabel: {
              shrink: true,
            },
          }}
          value={code}
          onChange={e => {
            setCode(e.target.value);
          }}
        />
        <Button color="primary" onClick={handleClick} variant="contained" sx={{ width: "fit-content" }}>
          {t("flashquizz.game.players.access")}
        </Button>
        {!isMobile && <BackgroundSlide width="40%" />}
      </Box>
    </Box>
  );
};

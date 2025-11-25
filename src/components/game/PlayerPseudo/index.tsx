import { Box, Button, ColorPicker, HexaColor, Stack, TextField, Typography } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import { FC, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { FlashquizzColor } from "@/core/style/colors";
import { useGameProvider } from "@/providers/GameProvider";

import { firstColor } from "./const";
import {
  PlayerPseudoContainer,
  bottomStyle,
  buttonLogoutStyle,
  buttonStyle,
  colorPickerStyle,
  headerStyle,
  metaTitlePseudoStyle,
  titleQuizStyle,
} from "./style";
import { IPlayerPseudoProps } from "./types";

export const PlayerPseudo: FC<IPlayerPseudoProps> = ({ logout, isMobile, handleAccess }) => {
  const [pseudo, setPseudo] = useState<string>("");
  const [color, setColor] = useState<HexaColor>(firstColor);
  const { game } = useGameProvider();

  const { t } = useTranslation();

  const flashquizzLogoSize = useMemo(() => {
    if (isMobile) return "40px";
    return "60px";
  }, [isMobile]);

  const handlePseudoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length <= 25) {
      setPseudo(e.target.value);
    }
  };

  const isPseudoValid = pseudo.trim().length > 0;

  return (
    <PlayerPseudoContainer isMobile={isMobile}>
      <Box sx={headerStyle}>
        <Box display="flex" alignItems="center" gap={2} minWidth={0}>
          <Stack height="100%" flexShrink={0}>
            <FlashQuizzLogo width={flashquizzLogoSize} height={flashquizzLogoSize} />
          </Stack>
          <Typography fontFamily="Comfortaa" component="h1" sx={metaTitlePseudoStyle} color={FlashquizzColor.DEFAULT}>
            {METATITLE}
          </Typography>
        </Box>
        <Button
          color="primary"
          onClick={logout}
          sx={buttonLogoutStyle}
          variant="text"
          startIcon={!isMobile && <LogoutIcon />}>
          {t("flashquizz.game.players.log.out")}
        </Button>
      </Box>
      <Box sx={bottomStyle}>
        {game?.quizz.title && (
          <Typography component="h1" sx={titleQuizStyle}>
            {game.quizz.title}
          </Typography>
        )}
        <Box display="flex" flexDirection="column" gap="2rem" alignItems="inherit" width="100%">
          <Box display="flex" alignItems="center" flexWrap="wrap" gap={1}>
            <TextField
              sx={{ width: "100%", maxWidth: "16rem" }}
              color="primary"
              label={t("flashquizz.game.players.pseudo.asterisk")}
              variant="outlined"
              slotProps={{
                input: {
                  placeholder: t("flashquizz.game.players.pseudo"),
                },
                inputLabel: {
                  shrink: true,
                },
                htmlInput: {
                  maxLength: 25,
                },
              }}
              value={pseudo}
              onChange={handlePseudoChange}
              helperText={`${pseudo.length}/25`}
            />
            <ColorPicker slotProps={colorPickerStyle} value={color} onChange={setColor} />
          </Box>
          <Button
            sx={buttonStyle}
            color="primary"
            onClick={() => {
              handleAccess(pseudo, color);
            }}
            variant="contained"
            disabled={!isPseudoValid}
            startIcon={<PlayCircleIcon sx={{ mr: 1 }} />}>
            {t("flashquizz.game.players.pseudo.access")}
          </Button>
        </Box>
      </Box>
      <Box />
      {!isMobile && <BackgroundSlide width="40%" />}
    </PlayerPseudoContainer>
  );
};
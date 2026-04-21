import { Box, Button, ColorPicker, HexaColor, Stack, TextField, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import { useSession } from "next-auth/react";
import { ChangeEvent, FC, FormEvent, useCallback, useState } from "react";
import { useTranslation } from "react-i18next";

import { CustomAvatar } from "@/components/CustomAvatar";
import { EYES_OPTIONS, MOUTH_OPTIONS } from "@/components/CustomAvatar/utils";
import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { useGame } from "@/providers/GameProvider";

import { ChevronControls } from "./ChevronControls";
import { DEFAULT_COLOR } from "./const";
import { colorPickerStyle } from "./style";
import { IPlayerPseudoProps } from "./types";
import { getRandomIndex } from "./utils";

export const PlayerPseudo: FC<IPlayerPseudoProps> = ({ onLogout }) => {
  const { t } = useTranslation();
  const { data: session } = useSession();
  const { game, join } = useGame();
  const isMobile = useMediaQuery(theme => theme.breakpoints.down("tablet"));

  const [nickname, setNickname] = useState<string>("");
  const [color, setColor] = useState<HexaColor>(DEFAULT_COLOR);
  const [eyesIndex, setEyesIndex] = useState<number>(() => getRandomIndex(EYES_OPTIONS.length));
  const [mouthIndex, setMouthIndex] = useState<number>(() => getRandomIndex(MOUTH_OPTIONS.length));

  const handleNicknameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNickname(e.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    join({
      username: nickname,
      color,
      externalId: session ? session.user.id : undefined,
      avatarEyes: eyesIndex,
      avatarMouth: mouthIndex,
    });
  };

  const isNicknameValid = nickname.trim().length > 0;

  const createIndexHandler = useCallback(
    (setter: React.Dispatch<React.SetStateAction<number>>, length: number, delta: number) => () => {
      setter(prev => (prev + delta + length) % length);
    },
    [],
  );

  return (
    <Stack
      sx={{
        width: isMobile ? "100%" : "70%",
        height: "100%",
        padding: { mobile: "3rem 1.75rem", tablet: "3rem", laptop: "3.25rem 8.75rem" },
      }}>
      {!isMobile && <BackgroundSlide />}
      <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
        <Stack direction="row" alignItems="center" spacing={2}>
          <FlashQuizzLogo width="3.5rem" />
          <Typography fontSize={{ mobile: "1.25rem", tablet: "1.75rem", laptop: "2.5rem" }} color="brand.main">
            {METATITLE}
          </Typography>
        </Stack>
        <Button variant="text" color="primary" startIcon={!isMobile && <LogoutIcon />} onClick={onLogout}>
          {t("flashquizz.game.players.log.out")}
        </Button>
      </Stack>
      <Stack flex={1} justifyContent="center" alignItems={isMobile ? "center" : undefined} zIndex={100}>
        <Typography
          component="h1"
          fontSize={{ mobile: "1.5rem", tablet: "2.25rem", laptop: "3rem" }}
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis",
            lineHeight: 1.3,
          }}>
          {game?.quizz.title}
        </Typography>
        <Stack component="form" onSubmit={handleSubmit} spacing={2.5} sx={{ marginTop: "5rem", width: "50%" }}>
          <TextField
            required
            variant="outlined"
            color="primary"
            label={t("flashquizz.game.players.pseudo")}
            value={nickname}
            onChange={handleNicknameChange}
            helperText={`${nickname.length}/25`}
            slotProps={{ htmlInput: { maxLength: 25 } }}
          />
          <Box display="flex" alignItems="center" justifyContent="center" gap={2}>
            <ChevronControls
              direction="left"
              onTopClick={createIndexHandler(setEyesIndex, EYES_OPTIONS.length, -1)}
              onBottomClick={createIndexHandler(setMouthIndex, MOUTH_OPTIONS.length, -1)}
            />
            <CustomAvatar color={color} eyes={EYES_OPTIONS[eyesIndex]} mouth={MOUTH_OPTIONS[mouthIndex]} size="xl" />
            <ChevronControls
              direction="right"
              onTopClick={createIndexHandler(setEyesIndex, EYES_OPTIONS.length, 1)}
              onBottomClick={createIndexHandler(setMouthIndex, MOUTH_OPTIONS.length, 1)}
            />
          </Box>
          <Box display="flex" justifyContent="center" alignItems="center">
            <ColorPicker slotProps={colorPickerStyle} value={color} onChange={setColor} />
          </Box>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            startIcon={<PlayCircleIcon />}
            disabled={!isNicknameValid}>
            {t("flashquizz.game.players.pseudo.access")}
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};

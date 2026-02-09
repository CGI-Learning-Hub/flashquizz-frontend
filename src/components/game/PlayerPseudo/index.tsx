import { Button, ColorPicker, HexaColor, Stack, TextField, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import LogoutIcon from "@mui/icons-material/Logout";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import { ChangeEvent, FC, FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";

import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { FlashquizzColor } from "@/core/style/colors";
import { useGameProvider } from "@/providers/GameProvider";
import { useWebSocket } from "@/providers/WebsocketProvider";
import { IWebsocketResponseType } from "@/types/websocket/IWebsocketResponseType";
import { IWebsocketJoinOnlyPayload, IWebsocketJoinPayload } from "@/types/websocket/responses/IWebsocketResponse";

import { DEFAULT_COLOR } from "./const";
import { IPlayerPseudoProps } from "./types";

export const PlayerPseudo: FC<IPlayerPseudoProps> = ({ onLogout }) => {
  const { t } = useTranslation();
  const { data: session } = useSession();
  const params = useParams();
  const { game } = useGameProvider();
  const { sendMessage } = useWebSocket();
  const isMobile = useMediaQuery(theme => theme.breakpoints.down("tablet"));

  const [nickname, setNickname] = useState<string>("");
  const [color, setColor] = useState<HexaColor>(DEFAULT_COLOR);

  const handleNicknameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNickname(e.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const user = localStorage.getItem(`user:${params.code}`);
    const parsedUser = user ? (JSON.parse(user) as IWebsocketJoinOnlyPayload) : null;

    const joinMessage: IWebsocketJoinPayload = {
      type: IWebsocketResponseType.JOIN,
      payload: {
        username: nickname,
        color,
        id: parsedUser?.id ?? undefined,
        externalId: session ? session.user.id : undefined,
      },
    };

    event.preventDefault();
    sendMessage(JSON.stringify(joinMessage));
  };

  const isNicknameValid = nickname.trim().length > 0;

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
          <Typography
            component="h1"
            fontFamily="Comfortaa"
            fontSize={{ mobile: "1.25rem", tablet: "1.75rem", laptop: "2.5rem" }}
            color={FlashquizzColor.DEFAULT}>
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
        <Stack component="form" onSubmit={handleSubmit} spacing={2.5} sx={{ marginTop: "5rem" }}>
          <Stack direction="row" alignItems="center">
            <TextField
              required
              variant="outlined"
              color="primary"
              label={t("flashquizz.game.players.pseudo")}
              value={nickname}
              onChange={handleNicknameChange}
              helperText={`${nickname.length}/25`}
              slotProps={{
                htmlInput: {
                  maxLength: 25,
                },
              }}
            />
            <ColorPicker value={color} onChange={setColor} />
          </Stack>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            startIcon={<PlayCircleIcon />}
            disabled={!isNicknameValid}
            sx={{ alignSelf: "flex-start" }}>
            {t("flashquizz.game.players.pseudo.access")}
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};

import { Box, Button, TextField, Typography } from "@cgi-learning-hub/ui";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";

import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { HeaderPlayer } from "@/components/headers/HeaderPlayer";

import { buttonStyle } from "./style";
import { PlayerPseudoProps } from "./types";

export const PlayerPseudo: FC<PlayerPseudoProps> = ({ logOut, isMobile, setAccessQuiz }) => {
  const [pseudo, setPseudo] = useState<string>("");

  const { t } = useTranslation();
  const handleSavePseudo = () => {
    setAccessQuiz(true);
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      height="100%"
      width={isMobile ? "100%" : "60%"}
      gap="20rem"
      alignItems="stretch"
      marginLeft="10%">
      <HeaderPlayer handleLogOut={logOut} />
      <Box display="flex" flexDirection="column" gap="6rem" width="70%">
        <Typography component="h1" fontSize="3rem">
          {"Quiz de culture générale" /*TODO: add quiz.tittle*/}
        </Typography>
        <Box display="flex" flexDirection="column" gap="2rem" width="40%">
          <TextField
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
            }}
            value={pseudo}
            onChange={e => setPseudo(e.target.value)}
          />
          {/*TODO add color picker */}
          <Button
            sx={buttonStyle}
            color="primary"
            onClick={handleSavePseudo}
            variant="contained"
            startIcon={<PlayCircleIcon sx={{ mr: 1 }} />}>
            {t("flashquizz.game.players.pseudo.access")}
          </Button>
        </Box>
      </Box>
      {!isMobile && <BackgroundSlide width="40%" />}
    </Box>
  );
};

import { Box, Button, TextField, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import { FC, useState } from "react";
import { useTranslation } from "react-i18next";

import { BackgroundSlide } from "@/components/SVG/BackgroundSlide";
import { FlashQuizzLogo } from "@/components/SVG/FlashQuizzLogo";
import { METATITLE } from "@/core/consts/const";
import { isEnterPressed, isValidCode } from "@/core/utils";

import { Container, FormWrapper, buttonStyle, logoWrapperStyle, textFieldStyle, titleStyle } from "./style";
import { IPlayerAccessProps } from "./types";

export const PlayerAccess: FC<IPlayerAccessProps> = ({ handleValidate }) => {
  const isMobile = useMediaQuery("(max-width: 500px)");
  const [code, setCode] = useState<string>("");
  const { t } = useTranslation();

  const handleCodeValidation = () => {
    if (isValidCode(code)) {
      handleValidate(code);
    }
  };

  const handleCodeChange = (value: string) => {
    const numericValue = value.replace(/\D/g, "").slice(0, 6);
    setCode(numericValue);
  };

  const isCodeValid = isValidCode(code);

  return (
    <Container isMobile={isMobile}>
      <Box sx={logoWrapperStyle}>
        <FlashQuizzLogo width="40%" height="40%" />
        <Typography component="h1" sx={titleStyle}>
          {METATITLE}
        </Typography>
      </Box>
      <FormWrapper isMobile={isMobile}>
        <TextField
          sx={textFieldStyle}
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
          onKeyDown={e => {
            if (isEnterPressed(e) && isCodeValid) {
              handleCodeValidation();
            }
          }}
          onChange={e => {
            handleCodeChange(e.target.value);
          }}
        />
        <Button
          sx={buttonStyle}
          color="primary"
          onClick={handleCodeValidation}
          variant="contained"
          disabled={!isCodeValid}>
          {t("flashquizz.game.players.access")}
        </Button>
        {!isMobile && <BackgroundSlide width="40%" />}
      </FormWrapper>
    </Container>
  );
};

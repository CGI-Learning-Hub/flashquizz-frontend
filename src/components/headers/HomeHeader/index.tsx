import { IconButton, Link, Stack, Tooltip, Typography, useMediaQuery } from "@cgi-learning-hub/ui";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import MenuIcon from "@mui/icons-material/Menu";
import NextLink from "next/link";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { METATITLE } from "@/core/consts/const";

import { FlashQuizzLogo } from "../../SVG/FlashQuizzLogo";
import { headingStyle, rowStyle } from "./style";
import { IHomeHeaderProps } from "./types";

export const HomeHeader: FC<IHomeHeaderProps> = ({
  children,
  padding = "1.5rem",
  quizTitle,
  onClickMenu,
  onClickHeading,
}) => {
  const { t } = useTranslation();
  const isLargeScreen = useMediaQuery(theme => theme.breakpoints.up("laptop"));

  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      spacing={1}
      sx={{ width: "100%", padding }}>
      <IconButton onClick={onClickMenu} sx={{ display: isLargeScreen ? "none" : undefined }}>
        <MenuIcon />
      </IconButton>
      {quizTitle ? (
        <Stack direction="row" flex={isLargeScreen ? 1 : 0} alignItems="center" spacing={1}>
          <Tooltip title={t("flashquizz.home.header.backto.myquizz")}>
            <Link component={NextLink} href="/quiz" onClick={onClickHeading}>
              <FlashQuizzLogo width="3rem" />
            </Link>
          </Tooltip>
          {isLargeScreen ? (
            <>
              <ChevronRightRoundedIcon sx={{ fontSize: "2rem", color: "grey.main" }} />
              <Tooltip title={t("flashquizz.home.header.backto.myquizz")}>
                <Link component={NextLink} href="/quiz" onClick={onClickHeading} underline="none">
                  <Typography component="h1" sx={headingStyle}>
                    {quizTitle}
                  </Typography>
                </Link>
              </Tooltip>
            </>
          ) : null}
        </Stack>
      ) : (
        <Link component={NextLink} href="/quiz" underline="none" onClick={onClickHeading} sx={[rowStyle, headingStyle]}>
          <FlashQuizzLogo width="3rem" onClick={onClickHeading} />
          {isLargeScreen ? METATITLE : null}
        </Link>
      )}
      {children}
    </Stack>
  );
};

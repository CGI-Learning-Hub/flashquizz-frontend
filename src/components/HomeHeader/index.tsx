import { FC } from "react";
import { HomeHeaderWrapper, Img } from "./style";
import { Box, Breadcrumbs, Link } from "@mui/material";
import { METATITLE } from "@/core/const";
import { useTranslation } from "react-i18next";
import { Button } from "@cgi-learning-hub/ui";

export const HomeHeader: FC = () => {

  const { t } = useTranslation();

  return (
    <HomeHeaderWrapper>
      <Box>
        <Img
          alt="Flashquizz logo"
          src="/logo.png"
        />
        <Breadcrumbs>
          <Link underline="hover" color="inherit" href="/">
            {METATITLE}
          </Link>
          <Link>
            {t("flashquizz.breadscumbs.home")}
          </Link>
        </Breadcrumbs>
      </Box>
      <Box>
        <Button
          color="primary"
          onClick={() => {}}
        >
          {t("flashquizz.home.create.quizz")}
        </Button>
      </Box>
    </HomeHeaderWrapper>
  )
}
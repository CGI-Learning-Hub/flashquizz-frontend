import { Box, Loader, ResourceCard, Typography } from "@cgi-learning-hub/ui";
import CalendarIcon from "@mui/icons-material/CalendarToday";
import QuestionIcon from "@mui/icons-material/LiveHelp";
import PublicIcon from "@mui/icons-material/Public";
import { useMediaQuery } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { useRouter } from "next/navigation";
import { FC, useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { FlashquizzColor } from "@/core/style/colors";
import { useQuizzSelectedProvider } from "@/providers/QuizzSelectedProvider";
import { AllQuizzResponse } from "@/types/response/AllQuizzResponse";
import { formatDate } from "@/utils/dateUtils";

import { GridStyle } from "./style";
import { AllQuizzProps } from "./types";

export const AllQuizz: FC<AllQuizzProps> = ({
  quizzes,
  hasMoreQuizzes,
  isLoading,
  onLoadMore,
  EmptyStateComponent,
  title,
  icon,
}) => {
  const { t } = useTranslation();
  const { toggleQuizzSelection, isQuizzSelected } = useQuizzSelectedProvider();
  const isBetween1200And1300 = useMediaQuery("(min-width: 1200px) and (max-width: 1300px)");
  const isBetween600And710 = useMediaQuery("(min-width: 600px) and (max-width: 710px)");
  const isSmallestScreen = useMediaQuery("(max-width: 350px)");
  const router = useRouter();

  const targetRef = useRef<HTMLDivElement | null>(null);

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      if (entries[0].isIntersecting && hasMoreQuizzes) {
        onLoadMore();
      }
    },
    [hasMoreQuizzes, onLoadMore],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: "0px",
      threshold: 1.0,
    });

    if (targetRef.current) {
      observer.observe(targetRef.current);
    }

    return () => {
      if (targetRef.current) {
        observer.unobserve(targetRef.current);
      }
    };
  }, [handleObserver]);

  const openQuizz = (quizz: AllQuizzResponse) => {
    return router.push(`/quizzies/${quizz.id}`);
  };

  return (
    <Box sx={{ padding: "2rem" }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        {icon}
        <Box component="h3" sx={{ marginLeft: "0.6rem", fontSize: "1.3rem" }}>
          {title}
        </Box>
      </Box>
      <Box sx={GridStyle}>
        <Grid
          container
          spacing={{ xs: 2, md: 3 }}
          columns={{ xs: 4, sm: 8, md: 8, lg: 12 }}
          sx={{
            alignItems: "center",
          }}>
          {quizzes?.map((quizz, index) => (
            <Grid
              size={4}
              key={quizz.id + "-" + index}
              sx={{
                "& > *": {
                  margin: "0 auto",
                },
              }}>
              <ResourceCard
                defaultImage={`/images/logo.svg`}
                image={quizz.image ? process.env.NEXT_PUBLIC_API_SERVER + "/files/" + quizz.image : undefined}
                title={quizz.title}
                isSelected={isQuizzSelected(quizz)}
                onSelect={() => toggleQuizzSelection(quizz)}
                onClick={() => openQuizz(quizz)}
                propertyItems={[
                  {
                    icon: <QuestionIcon sx={{ color: FlashquizzColor.DEFAULT }} />,
                    text: (
                      <Box sx={{ display: "flex" }}>
                        <Typography color={"text.secondary"} sx={{ fontWeight: "bold" }}>
                          {quizz?.questions ?? 0}
                        </Typography>
                        <Typography color="text.secondary" sx={{ marginLeft: "0.25rem" }}>
                          {t("flashquizz.quizz.card.questions")}
                        </Typography>
                      </Box>
                    ),
                  },
                  {
                    icon: <CalendarIcon sx={{ color: FlashquizzColor.DEFAULT }} />,
                    text: <Typography color="text.secondary">{formatDate(quizz.creationDate)}</Typography>,
                  },
                ]}
                infoIcons={
                  quizz.public
                    ? [
                        {
                          text: t("flashquizz.quizz.public"),
                          icon: <PublicIcon sx={{ color: theme => theme.palette.grey.darker }} />,
                        },
                      ]
                    : []
                }
                width={isBetween1200And1300 || isBetween600And710 || isSmallestScreen ? "100%" : undefined}
              />
            </Grid>
          ))}
          {!quizzes?.length && !isLoading && !hasMoreQuizzes && EmptyStateComponent}
        </Grid>
        <Box ref={targetRef}></Box>
        {isLoading ||
          (hasMoreQuizzes && (
            <Box sx={{ height: "100px" }}>
              <Loader />
            </Box>
          ))}
      </Box>
    </Box>
  );
};

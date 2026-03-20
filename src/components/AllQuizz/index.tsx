import { Box, Grid, Loader, ResourceCard, Typography } from "@cgi-learning-hub/ui";
import CalendarIcon from "@mui/icons-material/CalendarToday";
import QuestionIcon from "@mui/icons-material/LiveHelp";
import PublicIcon from "@mui/icons-material/Public";
import { useRouter } from "next/navigation";
import { FC, useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { fileUrl } from "@/core/utils";
import { useQuizzSelectedProvider } from "@/providers/QuizzSelectedProvider";
import { IAllQuizzResponse } from "@/types/response/AllQuizzResponse";
import { formatDate } from "@/utils/dateUtils";

import { GridStyle } from "./style";
import { IAllQuizzProps } from "./types";

export const AllQuizz: FC<IAllQuizzProps> = ({
  quizzes,
  hasMoreQuizzes,
  isLoading,
  onLoadMore,
  emptyState,
  title,
  icon,
}) => {
  const { t } = useTranslation();
  const { toggleQuizzSelection, isQuizzSelected } = useQuizzSelectedProvider();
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

  const openQuizz = (quizz: IAllQuizzResponse) => {
    router.push(`/quiz/${quizz.id}`);
  };

  return (
    <Box sx={{ padding: "2rem" }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        {icon}
        <Typography component="h1" fontSize="1.3rem" sx={{ marginLeft: "0.6rem" }}>
          {title}
        </Typography>
      </Box>
      <Box sx={GridStyle}>
        <Grid
          container
          spacing={3}
          columns={{ mobile: 4, tablet: 8, laptop: 12 }}
          sx={{
            alignItems: "center",
          }}>
          {quizzes?.map(quizz => (
            <Grid size={4} key={crypto.randomUUID()}>
              <Box sx={{ "&:hover": { cursor: "pointer" } }}>
                <ResourceCard
                  defaultImage={`/images/logo.svg`}
                  image={fileUrl(quizz.image)}
                  title={quizz.title}
                  isSelected={isQuizzSelected(quizz)}
                  onSelect={() => {
                    toggleQuizzSelection(quizz);
                  }}
                  onClick={() => {
                    openQuizz(quizz);
                  }}
                  propertyItems={[
                    {
                      icon: <QuestionIcon sx={{ color: "brand.main" }} />,
                      text: (
                        <Box sx={{ display: "flex" }}>
                          <Typography color={"text.secondary"} sx={{ fontWeight: "bold" }}>
                            {quizz.questions}
                          </Typography>
                          <Typography color="text.secondary" sx={{ marginLeft: "0.25rem" }}>
                            {quizz.questions <= 1
                              ? t("flashquizz.quizz.card.questions").slice(0, -1)
                              : t("flashquizz.quizz.card.questions")}
                          </Typography>
                        </Box>
                      ),
                    },
                    {
                      icon: <CalendarIcon sx={{ color: "grey.darker" }} />,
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
                  width="100%"
                />
              </Box>
            </Grid>
          ))}
          {!quizzes?.length && !isLoading && !hasMoreQuizzes && emptyState}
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

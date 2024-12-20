import { FC, useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import QuizIcon from '@mui/icons-material/Quiz';
import { Box } from "@mui/material";
import Grid from '@mui/material/Grid2';
import { useQuizzProvider } from "@/providers/QuizzProvider";
import { QuizzCard } from "@/components/QuizzCard";
import { Loader } from "@cgi-learning-hub/ui";
import { NUMBER_MORE_USERS } from "@/providers/QuizzProvider/utils";

export const AllQuizz: FC = () => {
  const { t } = useTranslation();
  const { quizzes, hasMoreQuizzes, isLoading, loadMoreQuizzes } = useQuizzProvider();
  const observerRef = useRef<IntersectionObserver | null>(null);
  const targetRef = useRef<HTMLDivElement | null>(null);

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      if (entries[0].isIntersecting && hasMoreQuizzes && !isLoading) {
        loadMoreQuizzes();
      }
    },
    [hasMoreQuizzes, isLoading, loadMoreQuizzes],
  );

  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: "0px",
      threshold: 1.0,
    });

    if (targetRef.current) {
      observerRef.current.observe(targetRef.current);
    }

    return () => {
      if (observerRef.current && targetRef.current) {
        observerRef.current.unobserve(targetRef.current);
      }
    };
  }, [quizzes, handleObserver]);

  return (
    <Box sx={{ padding: "2rem" }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <QuizIcon sx={{ marginRight: "10px" }} />
        <Box component="h3" sx={{ fontSize: "1.3rem" }}>{t("flashquizz.home.quizz.title")}</Box>
      </Box>
      <Box sx={{ padding: "1rem 0" }}>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 8, lg: 12 }}>
          {quizzes?.map((quizz, index) => (
            <Grid size={4} key={quizz.id}>
              <QuizzCard
                quizz={quizz}
                ref={index === quizzes.length - NUMBER_MORE_USERS ? targetRef : null}
              />
            </Grid>
          ))}
        </Grid>
        {isLoading && <Loader />}
      </Box>
    </Box>
  );
};

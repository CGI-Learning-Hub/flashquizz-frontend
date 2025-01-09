import { Box } from "@mui/material";
import Grid from "@mui/material/Grid2"
import { FC, useCallback, useEffect, useRef } from "react";
import { GridStyle } from "./style";
import { QuizzCard } from "@/components/QuizzCard";
import { Loader } from "@cgi-learning-hub/ui";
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

  return (
    <Box sx={{ padding: "2rem" }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        {icon}
        <Box component="h3" sx={{ marginLeft: "0.6rem", fontSize: "1.3rem" }}>
          {title}
        </Box>
      </Box>
      <Box sx={GridStyle}>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 8, lg: 12 }}>
          {quizzes?.map((quizz, index) => (
            <Grid size={4} key={quizz.id + "-" + index}>
              <QuizzCard quizz={quizz} />
            </Grid>
          ))}
          {!quizzes?.length && !isLoading && !hasMoreQuizzes && (
            EmptyStateComponent
          )}
        </Grid>
        <Box ref={targetRef}></Box>
        {isLoading || hasMoreQuizzes && (
          <Box sx={{ height: "100px" }}>
            <Loader />
          </Box>
        )}
      </Box>
    </Box>
  );
};
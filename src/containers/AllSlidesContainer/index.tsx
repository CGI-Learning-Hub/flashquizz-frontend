import { Box, Button, Paper } from "@cgi-learning-hub/ui";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useSlidesProvider } from "@/providers/SlidesProvider";

import { allSlidesContainerStyle, buttonStyle, listStyle, questionStyle } from "./style";

export const AllSlidesContainer: FC = () => {
  const { t } = useTranslation();
  const { questions, handleCreateQuestion, addSlideButtonRef } = useSlidesProvider();

  return (
    <Paper sx={allSlidesContainerStyle}>
      <Box component="ul" sx={listStyle}>
        {questions?.map((question, index) => (
          <Box component="li" key={question.id}>
            <Paper
              elevation={3}
              sx={questionStyle}
              role="article"
              aria-label={t("flashquizz.slide.question") + " " + (index + 1)}>
            </Paper>
          </Box>
        ))}
      </Box>
      <Box ref={addSlideButtonRef}>
        <Button
          color="primary"
          onClick={handleCreateQuestion}
          sx={buttonStyle}
          variant="contained"
          startIcon={<AddCircleIcon sx={{ mr: 0.5 }} />}>
          {t("flashquizz.slide.create.slide")}
        </Button>
      </Box>
    </Paper>
  );
};

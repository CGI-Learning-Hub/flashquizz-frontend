import { Box, Button } from "@cgi-learning-hub/ui";
import DeleteIcon from "@mui/icons-material/Delete";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { SlideWrapper, footerSlideStyle, slideContentStyle } from "./style";
import { SlideProps } from "./types";

export const Slide: FC<SlideProps> = ({ children, hasDeleteButton, handleDelete }) => {
  const { t } = useTranslation();
  return (
    <SlideWrapper>
      <Box sx={slideContentStyle}>{children}</Box>
      {hasDeleteButton && (
        <Box sx={footerSlideStyle}>
          <Button variant="outlined" color="primary" startIcon={<DeleteIcon />} onClick={handleDelete}>
            {t("flashquizz.delete")}
          </Button>
        </Box>
      )}
    </SlideWrapper>
  );
};

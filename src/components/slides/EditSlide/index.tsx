import { Box, Button } from "@cgi-learning-hub/ui";
import DeleteIcon from "@mui/icons-material/Delete";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { AllModalContainer } from "@/containers/AllModalContainer";
import { QUESTION_TYPE } from "@/core/enum/questionType";
import { useCurrentSlideProvider } from "@/providers/CurrentSlideProvider";
import { useModalProvider } from "@/providers/ModalProvider";
import { ModalEnum } from "@/providers/ModalProvider/types";

import { SlideWrapper, footerSlideStyle, slideContentStyle } from "./style";
import { SlideProps } from "./types";

export const EditSlide: FC<SlideProps> = ({ children, hasDeleteButton = false, handleDelete }) => {
  const { openModal } = useModalProvider();
  const { currentQuestion } = useCurrentSlideProvider();
  const { t } = useTranslation();

  const defaultHandleDelete = () => {
    openModal(ModalEnum.DELETE_QUESTION);
  };

  const onDelete = handleDelete ?? defaultHandleDelete;

  return (
    <>
      <SlideWrapper elevation={4} isSlidePresentation={currentQuestion?.type === QUESTION_TYPE.PRESENTATION}>
        <Box
          sx={{ ...slideContentStyle, height: currentQuestion?.type === QUESTION_TYPE.PRESENTATION ? "100%" : "none" }}
          width={currentQuestion?.type === QUESTION_TYPE.PRESENTATION ? "calc(100% - 5px)" : "none"}>
          {children}
        </Box>
        {hasDeleteButton && (
          <Box sx={footerSlideStyle}>
            <Button variant="outlined" color="primary" startIcon={<DeleteIcon />} onClick={onDelete}>
              {t("flashquizz.delete")}
            </Button>
          </Box>
        )}
      </SlideWrapper>
      <AllModalContainer />
    </>
  );
};

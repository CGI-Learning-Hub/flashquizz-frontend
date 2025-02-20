import { Box } from "@cgi-learning-hub/ui";

import { FirstSlide } from "@/components/FirstSlide";

import { slideContainerStyle } from "./style";

export const SlideContainer = () => {
  return (
    <Box sx={slideContainerStyle}>
      <FirstSlide />
    </Box>
  );
};

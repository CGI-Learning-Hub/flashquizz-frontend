import { SvgIconTypeMap } from "@cgi-learning-hub/ui";
import { OverridableComponent } from "@mui/material/OverridableComponent";

export interface IQuestionTypeButtonProps {
  label: string;
  icon: OverridableComponent<SvgIconTypeMap>;
  selected?: boolean;
  onClick?: () => void;
}

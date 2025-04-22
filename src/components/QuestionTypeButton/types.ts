import { SvgIconTypeMap } from "@mui/material";
import { OverridableComponent } from "@mui/material/OverridableComponent";

export interface IQuestionTypeButtonProps {
  label: string;
  icon: OverridableComponent<SvgIconTypeMap>;
  selected?: boolean;
  onClick?: () => void;
}

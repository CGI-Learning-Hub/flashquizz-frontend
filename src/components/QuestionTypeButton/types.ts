import { ElementType } from "react";

export interface QuestionTypeButtonProps {
  label: string;
  icon: ElementType;
  selected?: boolean;
  onClick?: () => void;
}

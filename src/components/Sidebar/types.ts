import { TabItem } from "@/components/Tabs/types";

export interface SidebarProps {
  open: boolean;
  onClose: () => void;
  tabs: TabItem[];
}

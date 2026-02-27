export interface MenuItem {
  category?: string;
  menu: {
    title: string;
    route: string;
    component?: React.ComponentType;
    subMenu?: {
      title: string;
      route: string;
      component?: React.ComponentType;
    }[];
    icon?: React.ComponentType;
  }[];
}
export type MenuList = MenuItem[];

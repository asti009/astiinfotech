export type SubmenuItem = {
  label: string;
  href: string;
  description?: string;
  icon?: string;
};

export type SubmenuGroup = {
  title: string;
  items: SubmenuItem[];
};

export type SimpleMegaMenuItem = {
  title: string;
  description: string;
  href: string;
  isNew?: boolean;
  external?: boolean;
};

export type HeaderItem = {
  label: string;
  href: string;
  highlight?: boolean;
  external?: boolean;
  submenu?: SubmenuItem[];
  megaMenu?: {
    layout?: "default" | "simple"; // simple = 2-column grid like About menu
    groups: SubmenuGroup[];
    simpleItems?: SimpleMegaMenuItem[]; // for simple layout
    featured?: {
      title: string;
      description: string;
      href: string;
      image?: string;
    };
  };
};

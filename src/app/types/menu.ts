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

export type HeaderItem = {
  label: string;
  href: string;
  submenu?: SubmenuItem[];
  megaMenu?: {
    groups: SubmenuGroup[];
    featured?: {
      title: string;
      description: string;
      href: string;
      image?: string;
    };
  };
};

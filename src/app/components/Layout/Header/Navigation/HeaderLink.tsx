"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeaderItem } from "../../../../types/menu";
import { Icon } from "@iconify/react";
import MegaMenu from "./MegaMenu";

const HeaderLink: React.FC<{ item: HeaderItem }> = ({ item }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMouseEnter = () => {
    if (item.megaMenu || item.submenu) {
      setMenuOpen(true);
    }
  };

  const handleMouseLeave = () => {
    setMenuOpen(false);
  };

  const path = usePathname();
  const isActive = item.href === path || path.startsWith(`/${item.label.toLowerCase()}`);
  const hasDropdown = item.megaMenu || item.submenu;

  return (
    <li
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        href={item.href}
        className={`flex items-center gap-1.5 text-[15px] font-medium tracking-[-0.1px] py-2 transition-colors duration-200 ${
          isActive
            ? "text-primary"
            : "text-gray-700 hover:text-primary"
        }`}
      >
        {item.label}
        {hasDropdown && (
          <Icon
            icon="solar:alt-arrow-down-linear"
            className={`w-4 h-4 transition-transform duration-200 ${
              menuOpen ? "rotate-180" : ""
            }`}
          />
        )}
      </Link>

      {/* Mega Menu */}
      {item.megaMenu && <MegaMenu item={item} isOpen={menuOpen} />}

      {/* Simple Dropdown (fallback for items without megaMenu) */}
      {item.submenu && !item.megaMenu && (
        <div
          className={`absolute left-1/2 -translate-x-1/2 pt-4 transition-all duration-200 ${
            menuOpen
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible -translate-y-2"
          }`}
        >
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden min-w-[280px]">
            <div className="py-2">
              {item.submenu?.map((subItem, index) => (
                <Link
                  key={index}
                  href={subItem.href}
                  className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors duration-150"
                >
                  <span className="text-sm font-medium">{subItem.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </li>
  );
};

export default HeaderLink;

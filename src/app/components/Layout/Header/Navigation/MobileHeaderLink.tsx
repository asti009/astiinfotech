"use client";
import { useState } from "react";
import Link from "next/link";
import { HeaderItem } from "../../../../types/menu";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";

interface MobileHeaderLinkProps {
  item: HeaderItem;
  onClose?: () => void;
}

const MobileHeaderLink: React.FC<MobileHeaderLinkProps> = ({ item, onClose }) => {
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const path = usePathname();
  const isActive = item.href === path || path.startsWith(`/${item.label.toLowerCase()}`);
  const hasSubmenu = item.megaMenu || item.submenu;

  const handleToggle = (e: React.MouseEvent) => {
    if (hasSubmenu) {
      e.preventDefault();
      setSubmenuOpen(!submenuOpen);
    }
  };

  // Get all items from mega menu groups or regular submenu
  const getMenuItems = () => {
    if (item.megaMenu) {
      return item.megaMenu.groups.flatMap(group => 
        group.items.map(subItem => ({
          ...subItem,
          groupTitle: group.title
        }))
      );
    }
    return item.submenu || [];
  };

  const menuItems = getMenuItems();

  return (
    <div className="border-b border-gray-100 last:border-b-0">
      {/* Main Link */}
      <div
        onClick={hasSubmenu ? handleToggle : undefined}
        className={`flex items-center justify-between py-4 cursor-pointer transition-colors duration-200 ${
          isActive
            ? "text-primary"
            : "text-gray-700 hover:text-primary"
        }`}
      >
        {hasSubmenu ? (
          <span className="text-base font-medium">{item.label}</span>
        ) : (
          <Link
            href={item.href}
            onClick={onClose}
            className="text-base font-medium flex-1"
          >
            {item.label}
          </Link>
        )}

        {hasSubmenu && (
          <Icon
            icon="solar:alt-arrow-down-linear"
            className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
              submenuOpen ? "rotate-180 text-primary" : ""
            }`}
          />
        )}
      </div>

      {/* Submenu */}
      {hasSubmenu && (
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            submenuOpen ? "max-h-[600px] opacity-100 mb-3" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-gray-50 rounded-xl p-3 space-y-1">
            {menuItems.map((subItem, index) => (
              <Link
                key={index}
                href={subItem.href}
                onClick={onClose}
                className="flex items-start gap-3 py-2.5 px-3 text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors duration-200"
              >
                <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-white shadow-sm">
                  <Icon
                    icon={subItem.icon || "solar:arrow-right-linear"}
                    className="w-4 h-4 text-primary"
                  />
                </span>
                <div className="flex-1 min-w-0">
                  <span className="block text-sm font-medium">{subItem.label}</span>
                  {subItem.description && (
                    <span className="block text-xs text-gray-400 mt-0.5">
                      {subItem.description}
                    </span>
                  )}
                </div>
              </Link>
            ))}

            {/* View All Link */}
            <Link
              href={item.href}
              onClick={onClose}
              className="flex items-center gap-2 mt-2 pt-3 px-3 text-sm font-medium text-primary border-t border-gray-200"
            >
              View all {item.label.toLowerCase()}
              <Icon icon="solar:arrow-right-linear" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileHeaderLink;

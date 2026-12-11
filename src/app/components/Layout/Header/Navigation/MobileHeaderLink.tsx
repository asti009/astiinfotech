"use client";
import { useState, useId } from "react";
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
  const submenuId = useId();
  const path = usePathname();
  const isActive = item.href === path || path.startsWith(`/${item.label.toLowerCase()}`);
  const hasSubmenu = item.megaMenu || item.submenu;

  const handleToggle = (e: React.MouseEvent | React.KeyboardEvent) => {
    if (hasSubmenu) {
      e.preventDefault();
      setSubmenuOpen(!submenuOpen);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (hasSubmenu && (e.key === 'Enter' || e.key === ' ')) {
      handleToggle(e);
    }
  };

  // Get all items from mega menu (simpleItems or groups) or regular submenu
  const getMenuItems = () => {
    if (item.megaMenu) {
      // Handle simpleItems layout
      if (item.megaMenu.simpleItems && item.megaMenu.simpleItems.length > 0) {
        return item.megaMenu.simpleItems.map(subItem => ({
          label: subItem.title,
          href: subItem.href,
          description: subItem.description,
          icon: undefined as string | undefined,
        }));
      }
      // Handle groups layout
      if (item.megaMenu.groups && item.megaMenu.groups.length > 0) {
        return item.megaMenu.groups.flatMap(group => 
          group.items.map(subItem => ({
            ...subItem,
            groupTitle: group.title
          }))
        );
      }
    }
    return item.submenu || [];
  };

  const menuItems = getMenuItems();

  return (
    <div className="border-b border-gray-100 last:border-b-0">
      {/* Main Link */}
      <div
        onClick={hasSubmenu ? handleToggle : undefined}
        onKeyDown={hasSubmenu ? handleKeyDown : undefined}
        role={hasSubmenu ? "button" : undefined}
        tabIndex={hasSubmenu ? 0 : undefined}
        aria-expanded={hasSubmenu ? submenuOpen : undefined}
        aria-controls={hasSubmenu ? submenuId : undefined}
        className={`flex items-center justify-between py-4 cursor-pointer transition-colors duration-200 ${
          isActive
            ? "text-primary"
            : "text-gray-700 hover:text-primary"
        } ${hasSubmenu ? 'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset rounded' : ''}`}
      >
        {hasSubmenu ? (
          <span className="text-base font-medium">{item.label}</span>
        ) : (
          <Link
            href={item.href}
            onClick={onClose}
            className="text-base font-medium flex-1 focus:outline-none focus-visible:text-primary"
            aria-current={isActive ? 'page' : undefined}
          >
            {item.label}
            {item.highlight && (
              <span className="ml-2 px-2 py-0.5 text-[10px] font-semibold bg-primary text-white rounded-full">
                NEW
              </span>
            )}
          </Link>
        )}

        {hasSubmenu && (
          <Icon
            icon="solar:alt-arrow-down-linear"
            className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
              submenuOpen ? "rotate-180 text-primary" : ""
            }`}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Submenu */}
      {hasSubmenu && menuItems.length > 0 && (
        <div
          id={submenuId}
          role="region"
          aria-label={`${item.label} submenu`}
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            submenuOpen ? "max-h-[800px] opacity-100 mb-3" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="bg-gray-50 rounded-xl p-3 space-y-1" aria-label={`${item.label} links`}>
            {menuItems.map((subItem, index) => (
              <Link
                key={index}
                href={subItem.href}
                onClick={onClose}
                className="flex items-start gap-3 py-2.5 px-3 text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
              >
                <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-white shadow-sm" aria-hidden="true">
                  <Icon
                    icon={subItem.icon || "solar:arrow-right-linear"}
                    className="w-4 h-4 text-primary"
                  />
                </span>
                <div className="flex-1 min-w-0">
                  <span className="block text-sm font-medium text-gray-900">{subItem.label}</span>
                  {subItem.description && (
                    <span className="block text-xs text-gray-500 mt-0.5 line-clamp-1">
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
              className="flex items-center gap-2 mt-2 pt-3 px-3 text-sm font-medium text-primary border-t border-gray-200 focus:outline-none focus-visible:underline"
            >
              View all {item.label.toLowerCase()}
              <Icon icon="solar:arrow-right-linear" className="w-4 h-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
};

export default MobileHeaderLink;

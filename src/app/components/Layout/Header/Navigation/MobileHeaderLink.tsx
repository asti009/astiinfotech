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

  const handleToggle = (e: React.MouseEvent) => {
    if (item.submenu) {
      e.preventDefault();
      setSubmenuOpen(!submenuOpen);
    }
  };

  return (
    <div className="border-b border-gray-100 dark:border-gray-800 last:border-b-0">
      {/* Main Link */}
      <div
        onClick={item.submenu ? handleToggle : undefined}
        className={`flex items-center justify-between py-4 cursor-pointer transition-colors duration-200 ${
          isActive 
            ? "text-primary" 
            : "text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-primary"
        }`}
      >
        {item.submenu ? (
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
        
        {item.submenu && (
          <Icon 
            icon="solar:alt-arrow-down-linear" 
            className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
              submenuOpen ? 'rotate-180 text-primary' : ''
            }`}
          />
        )}
      </div>

      {/* Submenu */}
      {item.submenu && (
        <div 
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            submenuOpen ? 'max-h-[500px] opacity-100 mb-3' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-2">
            {item.submenu.map((subItem, index) => (
              <Link
                key={index}
                href={subItem.href}
                onClick={onClose}
                className="flex items-center gap-3 py-2.5 px-3 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary hover:bg-white dark:hover:bg-gray-800 rounded-lg transition-colors duration-200"
              >
                <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-white dark:bg-gray-700 shadow-sm">
                  <Icon 
                    icon="solar:arrow-right-linear" 
                    className="w-3.5 h-3.5 text-gray-400"
                  />
                </span>
                <span className="text-sm font-medium">{subItem.label}</span>
              </Link>
            ))}
            
            {/* View All Link */}
            <Link
              href={item.href}
              onClick={onClose}
              className="flex items-center gap-2 mt-2 pt-2 px-3 text-sm font-medium text-primary border-t border-gray-200 dark:border-gray-700"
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

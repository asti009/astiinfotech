"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeaderItem } from "../../../../types/menu";
import { Icon } from "@iconify/react";

const HeaderLink: React.FC<{ item: HeaderItem }> = ({ item }) => {
  const [submenuOpen, setSubmenuOpen] = useState(false);

  const handleMouseEnter = () => {
    if (item.submenu) {
      setSubmenuOpen(true);
    }
  };

  const handleMouseLeave = () => {
    setSubmenuOpen(false);
  };

  const path = usePathname();
  const isActive = item.href === path || path.startsWith(`/${item.label.toLowerCase()}`);

  return (
    <li
      className="relative group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        href={item.href}
        className={`flex items-center gap-1 text-[15px] font-medium tracking-[-0.1px] py-2 transition-colors duration-200 ${
          isActive 
            ? "text-primary dark:text-primary" 
            : "text-gray-700 hover:text-primary dark:text-gray-200 dark:hover:text-primary"
        }`}
      >
        {item.label}
        {item.submenu && (
          <Icon 
            icon="solar:alt-arrow-down-linear" 
            className={`w-4 h-4 transition-transform duration-200 ${submenuOpen ? 'rotate-180' : ''}`}
          />
        )}
      </Link>
      
      {/* Dropdown Menu */}
      {item.submenu && (
        <div 
          className={`absolute left-1/2 -translate-x-1/2 pt-4 transition-all duration-200 ${
            submenuOpen 
              ? 'opacity-100 visible translate-y-0' 
              : 'opacity-0 invisible -translate-y-2'
          }`}
        >
          <div className="bg-white dark:bg-darkmode rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden min-w-[280px]">
            {/* Dropdown Header */}
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-700">
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {item.label}
              </span>
            </div>
            
            {/* Dropdown Items */}
            <div className="py-2">
              {item.submenu?.map((subItem, index) => (
                <Link
                  key={index}
                  href={subItem.href}
                  className="flex items-center gap-3 px-4 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-primary/5 dark:hover:bg-primary/10 hover:text-primary dark:hover:text-primary transition-colors duration-150 group/item"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 group-hover/item:bg-primary/10 dark:group-hover/item:bg-primary/20 transition-colors duration-150">
                    <Icon 
                      icon="solar:arrow-right-linear" 
                      className="w-4 h-4 text-gray-400 group-hover/item:text-primary transition-colors duration-150"
                    />
                  </span>
                  <span className="text-sm font-medium">{subItem.label}</span>
                </Link>
              ))}
            </div>
            
            {/* View All Link */}
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-700">
              <Link 
                href={item.href}
                className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-150"
              >
                View all {item.label.toLowerCase()}
                <Icon icon="solar:arrow-right-linear" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </li>
  );
};

export default HeaderLink;

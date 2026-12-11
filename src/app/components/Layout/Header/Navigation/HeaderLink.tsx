"use client";
import { useState, useEffect, useCallback, useId } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeaderItem } from "../../../../types/menu";
import { Icon } from "@iconify/react";
import MegaMenu from "./MegaMenu";

const HeaderLink: React.FC<{ item: HeaderItem }> = ({ item }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  const handleMouseEnter = () => {
    if (item.megaMenu || item.submenu) {
      setMenuOpen(true);
    }
  };

  const handleMouseLeave = () => {
    setMenuOpen(false);
  };

  // Handle keyboard navigation
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (item.megaMenu || item.submenu) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setMenuOpen(!menuOpen);
      } else if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    }
  }, [item.megaMenu, item.submenu, menuOpen]);

  // Close menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (menuOpen) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  const path = usePathname();
  const isActive = item.href === path || path.startsWith(`/${item.label.toLowerCase()}`);
  const hasDropdown = item.megaMenu || item.submenu;
  const isExternal = item.external || item.href.startsWith("http");

  const linkContent = (
    <>
      {item.label}
      {item.highlight && (
        <svg 
          aria-hidden="true" 
          viewBox="0 0 8 8" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="relative w-3 h-3 shrink-0"
          style={{ top: "-8px", marginLeft: "-6px" }}
        >
          <path d="M3.96837 0.00114814C4.01185 -0.00214969 4.04847 0.00105915 4.08908 0.0186559C4.13316 0.0375579 4.16933 0.071184 4.19144 0.113804C4.2174 0.164423 4.28481 0.421348 4.30525 0.49347L4.47028 1.07212C4.51712 1.23597 4.56069 1.39827 4.62184 1.55758C4.97229 2.47306 5.72911 3.17224 6.66823 3.44816L7.4899 3.68339C7.6158 3.71923 7.74959 3.7528 7.87243 3.79756C7.98406 3.83823 8.03223 3.97814 7.97735 4.08484C7.95662 4.12543 7.92321 4.15811 7.8822 4.17789C7.81024 4.21339 7.59349 4.26605 7.50727 4.29215C7.20903 4.38234 6.89742 4.46001 6.60062 4.55287C5.75467 4.82065 5.06201 5.43572 4.69513 6.24495C4.58424 6.48949 4.53128 6.69345 4.45814 6.94971L4.28185 7.56858C4.25441 7.66524 4.2288 7.76818 4.19509 7.86267C4.16795 7.93876 4.10572 7.97748 4.03016 7.99844C3.82172 8.01931 3.78872 7.82653 3.74822 7.67508C3.72769 7.59835 3.7047 7.52097 3.68303 7.44448L3.53832 6.93651C3.41347 6.49948 3.32964 6.21647 3.07417 5.82587C2.7075 5.26465 2.17119 4.83563 1.5437 4.60162C1.30201 4.51148 0.951278 4.4216 0.695287 4.34837L0.361701 4.25339C0.281272 4.23075 0.163946 4.20934 0.0943745 4.16667C0.0486645 4.13864 0.0141475 4.08805 0.0038674 4.0355C-0.0110814 3.95911 0.0176712 3.86459 0.0837933 3.81955C0.155552 3.77067 0.447539 3.70209 0.549086 3.67325L1.05722 3.52776C1.49344 3.40253 1.77193 3.31964 2.16256 3.06353C2.72299 2.69782 3.15198 2.16211 3.38682 1.53471C3.43865 1.39601 3.47574 1.26188 3.5164 1.11973L3.65285 0.641072C3.68175 0.539348 3.77601 0.158708 3.82226 0.090709C3.85757 0.0387792 3.90811 0.0126238 3.96837 0.00114814Z" fill="url(#nav-sparkle-gradient)"></path>
          <defs>
            <linearGradient id="nav-sparkle-gradient" x1="6.37448" y1="7.03103" x2="1.51221" y2="0.968919" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF512F"></stop>
              <stop offset="0.519231" stopColor="#F77624"></stop>
              <stop offset="1" stopColor="#F09819"></stop>
            </linearGradient>
          </defs>
        </svg>
      )}
      {hasDropdown && (
        <Icon
          icon="solar:alt-arrow-down-linear"
          className={`w-4 h-4 transition-transform duration-200 ${
            menuOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      )}
    </>
  );

  const linkClassName = `flex items-center gap-1.5 text-[14px] font-medium tracking-[-0.1px] py-2 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded ${
    isActive
      ? "text-primary"
      : "text-gray-700 hover:text-primary"
  }`;

  // Accessibility attributes for dropdown triggers
  const dropdownA11yProps = hasDropdown ? {
    'aria-expanded': menuOpen,
    'aria-haspopup': 'menu' as const,
    'aria-controls': menuId,
  } : {};

  return (
    <li
      className="relative"
      role="none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {isExternal ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
          role="menuitem"
          onKeyDown={handleKeyDown}
          {...dropdownA11yProps}
        >
          {linkContent}
          <span className="sr-only">(opens in new tab)</span>
        </a>
      ) : (
        <Link
          href={item.href}
          className={linkClassName}
          role="menuitem"
          onKeyDown={handleKeyDown}
          aria-current={isActive ? 'page' : undefined}
          {...dropdownA11yProps}
        >
          {linkContent}
        </Link>
      )}

      {/* Mega Menu */}
      {item.megaMenu && <MegaMenu item={item} isOpen={menuOpen} menuId={menuId} />}

      {/* Simple Dropdown (fallback for items without megaMenu) */}
      {item.submenu && !item.megaMenu && (
        <div
          id={menuId}
          role="menu"
          aria-label={`${item.label} submenu`}
          className={`absolute left-1/2 -translate-x-1/2 pt-4 transition-all duration-200 z-[100] ${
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
                  role="menuitem"
                  className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-primary/5 hover:text-primary transition-colors duration-150 focus:outline-none focus-visible:bg-primary/5 focus-visible:text-primary"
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

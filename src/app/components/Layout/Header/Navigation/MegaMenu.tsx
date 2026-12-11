"use client";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { HeaderItem } from "../../../../types/menu";

interface MegaMenuProps {
  item: HeaderItem;
  isOpen: boolean;
  menuId?: string;
}

const MegaMenu: React.FC<MegaMenuProps> = ({ item, isOpen, menuId }) => {
  if (!item.megaMenu) return null;

  const { groups, featured, layout, simpleItems } = item.megaMenu;
  const isSingleGroup = groups.length === 1;
  const isSimpleLayout = layout === "simple" && simpleItems;

  // Simple layout (3-column grid with arrow icons - like About menu)
  if (isSimpleLayout) {
    // Use 3 columns for more items, 2 columns for fewer
    const columnCount = simpleItems.length > 8 ? 3 : 2;
    const gridCols = columnCount === 3 ? "grid-cols-3" : "grid-cols-2";
    const menuWidth = columnCount === 3 ? "w-[1000px]" : "w-[800px]";
    
    return (
      <div
        id={menuId}
        role="menu"
        aria-label={`${item.label} menu`}
        className={`absolute left-1/2 -translate-x-1/2 ${menuWidth} pt-4 transition-all duration-300 z-[100] ${
          isOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className={`grid ${gridCols}`} role="none">
            {simpleItems.map((menuItem, index) => {
              const LinkComponent = menuItem.external ? 'a' : Link;
              const linkProps = menuItem.external 
                ? { href: menuItem.href, target: "_blank", rel: "noopener noreferrer" }
                : { href: menuItem.href };
              
              return (
                <LinkComponent
                  key={index}
                  {...linkProps}
                  role="menuitem"
                  className="group flex items-start justify-between p-4 hover:bg-gray-50 transition-colors duration-200 border-b border-r border-gray-100 last:border-r-0 [&:nth-child(3n)]:border-r-0 focus:outline-none focus-visible:bg-gray-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                >
                  <div className="flex-1 pr-3">
                    <span className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                      {menuItem.title}
                      {menuItem.isNew && (
                        <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold bg-red-500 text-white rounded uppercase tracking-wide">
                          NEW
                        </span>
                      )}
                      {menuItem.external && (
                        <Icon icon="tabler:external-link" className="w-3 h-3 text-gray-400" aria-hidden="true" />
                      )}
                      {menuItem.external && <span className="sr-only">(opens in new tab)</span>}
                    </span>
                    <span className="block text-xs text-gray-500 leading-relaxed">
                      {menuItem.description}
                    </span>
                  </div>
                  <span className="flex-shrink-0 mt-0.5 text-gray-300 group-hover:text-primary transition-colors" aria-hidden="true">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </span>
                </LinkComponent>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Default layout (grouped items with icons)
  return (
    <div
      id={menuId}
      role="menu"
      aria-label={`${item.label} menu`}
      className={`absolute left-1/2 -translate-x-1/2 w-[1000px] pt-4 transition-all duration-300 z-[100] ${
        isOpen
          ? "opacity-100 visible translate-y-0"
          : "opacity-0 invisible -translate-y-2 pointer-events-none"
      }`}
    >
      <div className="bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className="flex">
          {/* Menu Groups */}
          <div className={`flex-1 p-6 ${isSingleGroup ? '' : 'grid grid-cols-3 gap-6'}`}>
            {groups.map((group, groupIndex) => (
              <div key={groupIndex} className={isSingleGroup ? 'grid grid-cols-3 gap-4' : ''}>
                {!isSingleGroup && (
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                    {group.title}
                  </h3>
                )}
                {isSingleGroup && groupIndex === 0 && (
                  <div className="col-span-3 mb-4">
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      {group.title}
                    </h3>
                  </div>
                )}
                {group.items.map((subItem, itemIndex) => (
                  <Link
                    key={itemIndex}
                    href={subItem.href}
                    role="menuitem"
                    className={`group flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 focus:outline-none focus-visible:bg-gray-50 focus-visible:ring-2 focus-visible:ring-primary ${
                      isSingleGroup ? '' : 'mb-1'
                    }`}
                  >
                    <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-200" aria-hidden="true">
                      <Icon icon={subItem.icon || "solar:arrow-right-linear"} className="w-5 h-5" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors duration-200">
                        {subItem.label}
                      </span>
                      {subItem.description && (
                        <span className="block text-xs text-gray-500 mt-0.5 line-clamp-2">
                          {subItem.description}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>

          {/* Featured Section */}
          {featured && (
            <div className="w-72 bg-gradient-to-br from-gray-50 to-gray-100 p-6 flex flex-col justify-between border-l border-gray-100">
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">{featured.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">{featured.description}</p>
              </div>
              <Link href={featured.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded">
                Learn more
                <Icon icon="solar:arrow-right-linear" className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;

"use client";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { HeaderItem } from "../../../../types/menu";

interface MegaMenuProps {
  item: HeaderItem;
  isOpen: boolean;
}

const MegaMenu: React.FC<MegaMenuProps> = ({ item, isOpen }) => {
  if (!item.megaMenu) return null;

  const { groups, featured } = item.megaMenu;
  const isSingleGroup = groups.length === 1;

  return (
    <div
      className={`absolute left-1/2 -translate-x-1/2 w-screen max-w-5xl pt-4 transition-all duration-300 ${
        isOpen
          ? "opacity-100 visible translate-y-0"
          : "opacity-0 invisible -translate-y-2 pointer-events-none"
      }`}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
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
                    className={`group flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 ${
                      isSingleGroup ? '' : 'mb-1'
                    }`}
                  >
                    <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-200">
                      <Icon
                        icon={subItem.icon || "solar:arrow-right-linear"}
                        className="w-5 h-5"
                      />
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
                <h4 className="text-sm font-semibold text-gray-900 mb-2">
                  {featured.title}
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {featured.description}
                </p>
              </div>
              <Link
                href={featured.href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200"
              >
                Learn more
                <Icon icon="solar:arrow-right-linear" className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;

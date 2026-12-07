import React from 'react';
import { Link } from 'react-router-dom';

// ============================================================================
// REUSABLE BREADCRUMB COMPONENT (Supports React Router links & click handlers)
// ============================================================================
const BreadCrumb = ({ items = [], separator = '|', className = '' }) => {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-2 sm:gap-2.5 lg:gap-3 text-xs sm:text-sm lg:text-[15px] 2xl:text-base leading-none select-none ${className}`}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={`${item.label}-${index}`}>
            {index > 0 && (
              <span aria-hidden="true" className="text-neutral-400 font-light">
                {separator}
              </span>
            )}

            {isLast ? (
              <span aria-current="page" className="font-bold text-neutral-800">
                {item.label}
              </span>
            ) : item.to ? (
              <Link
                to={item.to}
                className="font-normal text-neutral-500 hover:text-neutral-800 transition-colors"
              >
                {item.label}
              </Link>
            ) : item.onClick ? (
              <button
                type="button"
                onClick={item.onClick}
                className="font-normal text-neutral-500 hover:text-neutral-800 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ) : (
              <span className="font-normal text-neutral-500">{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default BreadCrumb;

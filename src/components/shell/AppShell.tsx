'use client';

import React, { createContext, useContext } from 'react';

const BrandContext = createContext<string | undefined>(undefined);

export function useRoverBrand(): string | undefined {
  return useContext(BrandContext);
}

export interface AppShellProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
  brand?: string;
}

export const AppShell = React.forwardRef<HTMLDivElement, AppShellProps>(
  ({ children, className = '', brand, ...props }, ref) => {
    const inheritedBrand = useContext(BrandContext);
    const resolvedBrand = brand ?? inheritedBrand;

    return (
      <BrandContext.Provider value={resolvedBrand}>
        <div
          ref={ref}
          className={`rv-container ${className}`.trim()}
          data-rv-brand={resolvedBrand}
          {...props}
        >
          {children}
        </div>
      </BrandContext.Provider>
    );
  }
);
AppShell.displayName = 'AppShell';

export interface MainContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

export const MainContent = React.forwardRef<HTMLDivElement, MainContentProps>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`rv-mainContent ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    );
  }
);
MainContent.displayName = 'MainContent';

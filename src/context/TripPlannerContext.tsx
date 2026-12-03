'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import TripPlannerModal from '@/components/common/TripPlannerModal';

interface TripPlannerContextType {
  isOpen: boolean;
  openPlanner: () => void;
  closePlanner: () => void;
}

const TripPlannerContext = createContext<TripPlannerContextType>({
  isOpen: false,
  openPlanner: () => {},
  closePlanner: () => {},
});

export function TripPlannerProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openPlanner = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closePlanner = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  // Intercept anchor clicks on #custom-journey or #plan-trip across any page
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a, button');
      if (!target) return;

      const href = target.getAttribute('href');
      if (
        href &&
        (href === '#custom-journey' ||
          href === '/#custom-journey' ||
          href === '#plan-trip' ||
          href === '/#plan-trip')
      ) {
        e.preventDefault();
        openPlanner();
      }
    };

    // Check initial hash on mount
    if (
      typeof window !== 'undefined' &&
      (window.location.hash === '#custom-journey' || window.location.hash === '#plan-trip')
    ) {
      openPlanner();
    }

    const handleHashChange = () => {
      if (window.location.hash === '#custom-journey' || window.location.hash === '#plan-trip') {
        openPlanner();
      }
    };

    document.addEventListener('click', handleAnchorClick, true);
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      document.removeEventListener('click', handleAnchorClick, true);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [openPlanner]);

  return (
    <TripPlannerContext.Provider value={{ isOpen, openPlanner, closePlanner }}>
      {children}
      <TripPlannerModal isOpen={isOpen} onClose={closePlanner} />
    </TripPlannerContext.Provider>
  );
}

export function useTripPlanner() {
  const context = useContext(TripPlannerContext);
  if (!context) {
    throw new Error('useTripPlanner must be used within a TripPlannerProvider');
  }
  return context;
}

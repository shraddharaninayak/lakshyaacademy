import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';

const UIContext = createContext({
  isMobileMenuOpen: false,
  openMobileMenu: () => {},
  closeMobileMenu: () => {},
  isEnquiryOpen: false,
  activeCourse: '',
  openEnquiry: () => {},
  closeEnquiry: () => {}
});

export function UIProvider({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [activeCourse, setActiveCourse] = useState('');
  const location = useLocation();

  const openMobileMenu = useCallback(() => {
    setIsEnquiryOpen(false);
    setIsMobileMenuOpen(true);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const openEnquiry = useCallback((defaultCourse = '') => {
    setIsMobileMenuOpen(false);
    setActiveCourse(defaultCourse || '');
    setIsEnquiryOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsEnquiryOpen(false);
  }, []);

  // Lock body scroll only when an overlay drawer is open
  useEffect(() => {
    document.body.style.overflow = (isMobileMenuOpen || isEnquiryOpen) ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen, isEnquiryOpen]);

  // Close drawers automatically on route transitions
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsEnquiryOpen(false);
  }, [location.pathname]);

  // Close drawers on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsEnquiryOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <UIContext.Provider
      value={{
        isMobileMenuOpen,
        openMobileMenu,
        closeMobileMenu,
        isEnquiryOpen,
        activeCourse,
        openEnquiry,
        closeEnquiry
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  return useContext(UIContext);
}

import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/navbar/Navbar';
import MobileDrawer from '../components/navbar/MobileDrawer';
import Footer from '../components/footer/Footer';
import FloatingSocialToolbar from '../components/common/FloatingSocialToolbar';
import EnquiryPopover from '../components/common/EnquiryPopover';
import { useSeoMeta } from '../hooks/useSeoMeta';
import { useBodyClass } from '../hooks/useBodyClass';
import { useScrollEffects } from '../hooks/useScrollEffects';

export default function MainLayout({ children, bodyClassOverride = '', showEnquiryPopover = true }) {
  const { pathname } = useLocation();
  useSeoMeta(pathname);
  useBodyClass(pathname, bodyClassOverride);
  useScrollEffects();

  return (
    <>
      <div className="page-wrap">
        <Navbar />
        <MobileDrawer />
        <main>{children}</main>
        <Footer />
        {showEnquiryPopover && <EnquiryPopover />}
      </div>
      <FloatingSocialToolbar />
    </>
  );
}

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';

import Header from './Header.jsx';
import Footer from './Footer.jsx';
import MobileBottomNav from './MobileBottomNav.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import VisuallyHidden from '../ui/VisuallyHidden.jsx';

/**
 * <PageShell>
 * Wraps every routed page. Provides the top header, the mobile bottom nav,
 * the skip-to-content link, and scroll restoration on route change.
 */
export default function PageShell({ children }) {
  const { t } = useLanguage();
  const location = useLocation();

  // Scroll to top on route change (or restore hash if present).
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [location.pathname, location.hash]);

  return (
    <>
      <a href="#main" className="skip-link">{t('common.skipToContent')}</a>
      <Header />
      <main id="main" className="page-main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}

PageShell.propTypes = { children: PropTypes.node };

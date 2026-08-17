import { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import PageShell from './components/layout/PageShell.jsx';
import ErrorBoundary from './components/ui/ErrorBoundary.jsx';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const ProductsPage = lazy(() => import('./pages/ProductsPage.jsx'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage.jsx'));
const ApplicationsPage = lazy(() => import('./pages/ApplicationsPage.jsx'));
const ServiceSupportPage = lazy(() => import('./pages/ServiceSupportPage.jsx'));
const QualityControlPage = lazy(() => import('./pages/QualityControlPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

function RouteFallback() {
  return null;
}

/**
 * <App>
 * Top-level routed app. Wraps everything in <PageShell> + <ErrorBoundary>.
 * Scroll restoration lives in <PageShell>.
 */
export default function App() {
  const location = useLocation();
  return (
    <ErrorBoundary>
      <PageShell>
        <Suspense fallback={<RouteFallback />}>
          <Routes key={location.key}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/applications" element={<ApplicationsPage />} />
            <Route path="/service-support" element={<ServiceSupportPage />} />
            <Route path="/quality-control" element={<QualityControlPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </PageShell>
    </ErrorBoundary>
  );
}

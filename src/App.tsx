import type { ReactElement } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ALL_ROUTES, type RoutePath } from './data/routes';
import { AboutContributePage } from './pages/AboutContributePage';
import { AboutNewsPage } from './pages/AboutNewsPage';
import { AboutPage } from './pages/AboutPage';
import { AboutPublicationsPage } from './pages/AboutPublicationsPage';
import { AboutTeamPage } from './pages/AboutTeamPage';
import { DownloadPage } from './pages/DownloadPage';
import { DpgPage } from './pages/DpgPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { DigitalSigningPage } from './pages/products/DigitalSigningPage';
import { FormFillingPage } from './pages/products/FormFillingPage';
import { LanguagesPage } from './pages/products/LanguagesPage';
import { LlmProvidersPage } from './pages/products/LlmProvidersPage';
import { PeriodicReportsPage } from './pages/products/PeriodicReportsPage';
import { ProductsPage } from './pages/products/ProductsPage';
import { ProfileContextPage } from './pages/products/ProfileContextPage';
import { ServiceAnalyzerPage } from './pages/products/ServiceAnalyzerPage';
import { SubmissionsAnalyticsPage } from './pages/products/SubmissionsAnalyticsPage';
import { TemplatePacksPage } from './pages/products/TemplatePacksPage';
import { TemplateStudioPage } from './pages/products/TemplateStudioPage';
import { VoiceRecognitionPage } from './pages/products/VoiceRecognitionPage';
import { TermsPage } from './pages/TermsPage';
import { TutorialPage } from './pages/TutorialPage';

const PORTED_SUB_ROUTES: Record<Exclude<RoutePath, '/'>, ReactElement> = {
  '/download': <DownloadPage />,
  '/dpg': <DpgPage />,
  '/privacy': <PrivacyPage />,
  '/terms': <TermsPage />,
  '/tutorial': <TutorialPage />,
  '/about': <AboutPage />,
  '/about/contribute': <AboutContributePage />,
  '/about/news': <AboutNewsPage />,
  '/about/publications': <AboutPublicationsPage />,
  '/about/team': <AboutTeamPage />,
  '/products': <ProductsPage />,
  '/products/digital-signing': <DigitalSigningPage />,
  '/products/form-filling': <FormFillingPage />,
  '/products/languages': <LanguagesPage />,
  '/products/llm-providers': <LlmProvidersPage />,
  '/products/periodic-reports': <PeriodicReportsPage />,
  '/products/profile-context': <ProfileContextPage />,
  '/products/service-analyzer': <ServiceAnalyzerPage />,
  '/products/submissions-analytics': <SubmissionsAnalyticsPage />,
  '/products/template-packs': <TemplatePacksPage />,
  '/products/template-studio': <TemplateStudioPage />,
  '/products/voice-recognition': <VoiceRecognitionPage />,
};

function IndexHtmlRedirect({ to }: { to: string }) {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: to, search, hash }} replace />;
}

export function AppRoutes() {
  const subRoutes = ALL_ROUTES.filter((route): route is Exclude<RoutePath, '/'> => route !== '/');

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<IndexHtmlRedirect to="/" />} />
        {subRoutes.map((route) => (
          <Route key={route} path={route} element={PORTED_SUB_ROUTES[route]} />
        ))}
        {subRoutes.map((route) => (
          <Route
            key={`${route}/index.html`}
            path={`${route}/index.html`}
            element={<IndexHtmlRedirect to={`${route}/`} />}
          />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;

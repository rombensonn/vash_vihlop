import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })));
const ServicePage = lazy(() => import('./pages/ServicePage').then((module) => ({ default: module.ServicePage })));
const PricesPage = lazy(() => import('./pages/PricesPage').then((module) => ({ default: module.PricesPage })));
const WorksPage = lazy(() => import('./pages/WorksPage').then((module) => ({ default: module.WorksPage })));
const ReviewsPage = lazy(() => import('./pages/ReviewsPage').then((module) => ({ default: module.ReviewsPage })));
const ContactsPage = lazy(() => import('./pages/ContactsPage').then((module) => ({ default: module.ContactsPage })));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then((module) => ({ default: module.PrivacyPage })));
const ThanksPage = lazy(() => import('./pages/ThanksPage').then((module) => ({ default: module.ThanksPage })));

export const AppRoutes = () => {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/prices" element={<PricesPage />} />
        <Route path="/works" element={<WorksPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/thanks" element={<ThanksPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Suspense>
  );
};

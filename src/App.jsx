import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Code-split pages for faster first load.
const Home = lazy(() => import('./pages/Home'));
const Profile = lazy(() => import('./pages/Profile'));
const Advisor = lazy(() => import('./pages/Advisor'));
const Careers = lazy(() => import('./pages/Careers'));
const CareerDetail = lazy(() => import('./pages/CareerDetail'));
const Roadmap = lazy(() => import('./pages/Roadmap'));
const Motivation = lazy(() => import('./pages/Motivation'));
const JobPrep = lazy(() => import('./pages/JobPrep'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Loading">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600 dark:border-slate-700 dark:border-t-brand-400" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/advisor" element={<Advisor />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/careers/:id" element={<CareerDetail />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/motivation" element={<Motivation />} />
            <Route path="/job-prep" element={<JobPrep />} />

            {/* friendly aliases */}
            <Route path="/daily-motivation" element={<Navigate to="/motivation" replace />} />
            <Route path="/job-internship-prep" element={<Navigate to="/job-prep" replace />} />
            <Route path="/ai-advisor" element={<Navigate to="/advisor" replace />} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

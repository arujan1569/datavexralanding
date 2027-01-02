import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import CookieBanner from './components/CookieBanner.jsx';
import ChatwootWidget from './components/ChatwootWidget.jsx';
import useHashNavigation from './hooks/useHashNavigation.js';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Features from './sections/Features.jsx';
import HowItWorks from './sections/HowItWorks.jsx';
import DemoVideo from './sections/DemoVideo.jsx';
import Pricing from './sections/Pricing.jsx';
import ClientReviews from './sections/ClientReviews.jsx';
import Contact from './sections/Contact.jsx';

// Secondary routes are split into their own chunks so the landing page only
// ships the JavaScript it needs.
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const ProductPage = lazy(() => import('./pages/ProductPage.jsx'));
const TechSolutionPage = lazy(() => import('./pages/TechSolutionPage.jsx'));
const LegalPage = lazy(() => import('./pages/LegalPage.jsx'));
const SuccessPage = lazy(() => import('./pages/SuccessPage.jsx'));
const CancelPage = lazy(() => import('./pages/CancelPage.jsx'));

function LandingPage() {
  return (
    <>
      <Hero />
      <About />
      <Features />
      <DemoVideo />
      <HowItWorks />
      <Pricing />
      <ClientReviews />
      <Contact />
    </>
  );
}

export default function App() {
  useHashNavigation();

  return (
    <div className="min-h-screen overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="pt-16 outline-none">
        <Suspense fallback={<div className="min-h-[70vh] bg-cloud" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/vex-rely-x1" element={<ProductPage />} />
            <Route path="/tech-solution" element={<TechSolutionPage />} />
            <Route path="/checkout/success" element={<SuccessPage />} />
            <Route path="/checkout/cancel" element={<CancelPage />} />
            <Route path="/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
            <Route path="/cookies" element={<LegalPage type="cookies" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CookieBanner />
      <ChatwootWidget />
    </div>
  );
}

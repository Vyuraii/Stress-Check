import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppContext } from './context/AppContext';
import useAuth from './hooks/useAuth';

import BottomNav from './components/layout/BottomNav';
import Sidebar from './components/layout/Sidebar';
import RightPanel from './components/layout/RightPanel';
import PageWrapper from './components/layout/PageWrapper';
import ErrorBoundary from './components/ErrorBoundary';
import AnimatedForest from './components/ui/AnimatedForest';

// Pages
import Home from './pages/Home';
import StressCheck from './pages/StressCheck';
import DailyStory from './pages/DailyStory';
import Insights from './pages/Insights';
import Settings from './pages/Pengaturan';
import RiwayatHarian from './pages/RiwayatHarian';
import LaporanMingguan from './pages/LaporanMingguan';
import Edukasi from './pages/Edukasi';
import Profil from './pages/Profil';

// Auth
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Wellness Tools
import AffirmationTool from './pages/wellness/AffirmationTool';
import ReadingTool from './pages/wellness/ReadingTool';
import TerapiMusik from './pages/wellness/TerapiMusik';

import BreathingExercise from './components/wellness/BreathingExercise';
import MovementExercise from './components/wellness/MovementExercise';
import GroundingExercise from './components/wellness/GroundingExercise';

/* ─── Protected Route Wrapper ─── */
function ProtectedRoute({ children }) {
  const { isLoggedIn, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F5F0E8]">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-pulse">🌿</div>
          <p className="text-[#3D5A2A] font-bold text-sm uppercase tracking-widest">Memuat...</p>
        </div>
      </div>
    );
  }
  
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return children;
}

/* ─── Animated Routes (Protected) ─── */
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <PageWrapper title="Beranda. MindCare">
            <Home />
          </PageWrapper>
        } />
        <Route path="/stress-check" element={
          <PageWrapper title="Cek Stres. MindCare" className="pt-4 md:pt-8 pb-4 md:pb-8">
            <StressCheck />
          </PageWrapper>
        } />
        <Route path="/daily-story" element={
          <PageWrapper title="Cerita Harian. MindCare">
            <DailyStory />
          </PageWrapper>
        } />
        <Route path="/insights" element={
          <PageWrapper title="Insight. MindCare">
            <Insights />
          </PageWrapper>
        } />
        <Route path="/tentang" element={
          <PageWrapper title="Tentang. MindCare">
            <Settings />
          </PageWrapper>
        } />
        <Route path="/settings" element={<Navigate to="/tentang" replace />} />
        <Route path="/riwayat" element={
          <PageWrapper title="Riwayat Harian. MindCare">
            <RiwayatHarian />
          </PageWrapper>
        } />
        <Route path="/laporan" element={
          <PageWrapper title="Laporan Mingguan. MindCare">
            <LaporanMingguan />
          </PageWrapper>
        } />
        <Route path="/edukasi" element={
          <PageWrapper title="Edukasi. MindCare">
            <Edukasi />
          </PageWrapper>
        } />
        <Route path="/profil" element={
          <PageWrapper title="Profil. MindCare">
            <Profil />
          </PageWrapper>
        } />

        {/* Wellness Tool Routes */}
        <Route path="/wellness/afirmasi" element={
          <PageWrapper title="Afirmasi Positif. MindCare">
            <AffirmationTool />
          </PageWrapper>
        } />
        <Route path="/wellness/bacaan" element={
          <PageWrapper title="Bacaan Penenang. MindCare">
            <ReadingTool />
          </PageWrapper>
        } />
        <Route path="/wellness/musik" element={
          <PageWrapper title="Terapi Musik. MindCare">
            <TerapiMusik />
          </PageWrapper>
        } />
        <Route path="/wellness/music" element={<Navigate to="/wellness/musik" replace />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

/* ─── Main App ─── */
export default function App() {
  const { openTool, setOpenTool } = React.useContext(AppContext);
  const { isLoggedIn, isLoading } = useAuth();

  // Show auth pages without the main layout
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F5F0E8]">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-pulse">🌿</div>
          <p className="text-[#3D5A2A] font-bold text-sm uppercase tracking-widest">Memuat...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <ErrorBoundary>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="flex h-screen w-screen overflow-hidden bg-mindcare-bg">
        {/* LEFT SIDEBAR — fixed/sticky */}
        <Sidebar />

        {/* MAIN CONTENT — scrollable */}
        <div className="flex-1 h-screen overflow-y-auto relative scroll-smooth scrollbar-hide">
          <AnimatedForest />
          <div className="relative z-10">
            <AnimatedRoutes />
          </div>
          <BottomNav />
        </div>

        {/* RIGHT PANEL — fixed/sticky */}
        <div className="hidden lg:block w-[280px] min-w-[280px] h-screen flex-shrink-0">
          <RightPanel />
        </div>

        {/* Global Wellness Modals */}
        <AnimatePresence>
          {openTool === 'breathing' && <BreathingExercise onClose={() => setOpenTool(null)} />}
          {openTool === 'movement' && <MovementExercise onClose={() => setOpenTool(null)} />}
          {openTool === 'grounding' && <GroundingExercise onClose={() => setOpenTool(null)} />}
        </AnimatePresence>
      </div>
    </ErrorBoundary>
  );
}

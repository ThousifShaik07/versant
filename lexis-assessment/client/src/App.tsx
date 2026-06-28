import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardPage from './pages/DashboardPage';
import TestPage from './pages/TestPage';
import ResultPage from './pages/ResultPage';
import ProfilePage from './pages/ProfilePage';
import InstructionsPage from './pages/InstructionsPage';
import LeaderboardPage from './pages/LeaderboardPage';
import AdminDashboard from './pages/AdminDashboard';
import NotFoundPage from './pages/NotFoundPage';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Authenticated Routes with Dashboard Layout */}
        <Route path="/dashboard" element={
          <DashboardLayout>
            <DashboardPage />
          </DashboardLayout>
        } />
        <Route path="/profile" element={
          <DashboardLayout>
            <ProfilePage />
          </DashboardLayout>
        } />
        <Route path="/instructions" element={
          <DashboardLayout>
            <InstructionsPage />
          </DashboardLayout>
        } />
        <Route path="/leaderboard" element={
          <DashboardLayout>
            <LeaderboardPage />
          </DashboardLayout>
        } />
        <Route path="/certificates" element={
          <DashboardLayout>
            <div className="flex items-center justify-center h-[60vh] text-muted-foreground font-bold italic">
              Your certificates will appear here once you complete a test.
            </div>
          </DashboardLayout>
        } />
        <Route path="/settings" element={
          <DashboardLayout>
            <div className="flex items-center justify-center h-[60vh] text-muted-foreground font-bold italic">
              System Settings Module
            </div>
          </DashboardLayout>
        } />

        {/* Test Module Routes (Special Layouts) */}
        <Route path="/test" element={<TestPage />} />
        <Route path="/result" element={
          <DashboardLayout>
             <ResultPage />
          </DashboardLayout>
        } />

        {/* Admin Routes */}
        <Route path="/admin" element={
          <DashboardLayout>
            <AdminDashboard />
          </DashboardLayout>
        } />

        {/* 404 Route */}
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </Router>
  );
};

export default App;

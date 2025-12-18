import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import Login from './pages/login';
import QRAttendanceScanner from './pages/qr-attendance-scanner';
import StudentDashboard from './pages/student-dashboard';
import AdminControlPanel from './pages/admin-control-panel';
import LiveLocationDashboard from './pages/live-location-dashboard';
import TeacherDashboard from './pages/teacher-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AdminControlPanel />} />
        <Route path="/login" element={<Login />} />
        <Route path="/qr-attendance-scanner" element={<QRAttendanceScanner />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/admin-control-panel" element={<AdminControlPanel />} />
        <Route path="/live-location-dashboard" element={<LiveLocationDashboard />} />
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;

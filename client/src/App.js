import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import PrivateRoute from './components/Auth/PrivateRoute';
import AdminLayout from './components/Layout/AdminLayout';
import TeacherLayout from './components/Layout/TeacherLayout';
import AdminDashboard from './pages/Admin/Dashboard';
import TeacherDashboard from './pages/Teacher/Dashboard';
import TeacherManagement from './pages/Admin/TeacherManagement';
import ScheduleManagement from './pages/Admin/ScheduleManagement';
import PerformanceEvaluation from './pages/Admin/PerformanceEvaluation';
import PayrollManagement from './pages/Admin/PayrollManagement';
import TrainingManagement from './pages/Admin/TrainingManagement';
import Reports from './pages/Admin/Reports';
import Settings from './pages/Admin/Settings';
import Profile from './pages/Teacher/Profile';
import Schedule from './pages/Teacher/Schedule';
import Performance from './pages/Teacher/Performance';
import Payroll from './pages/Teacher/Payroll';
import Training from './pages/Teacher/Training';
import Help from './pages/Teacher/Help';


import LandingPage from './pages/LandingPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin */}
        <Route
          path="/admin/*"
          element={
            <PrivateRoute role="admin">
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="teachers" element={<TeacherManagement />} />
          <Route path="schedule" element={<ScheduleManagement />} />
          <Route path="performance" element={<PerformanceEvaluation />} />
          <Route path="payroll" element={<PayrollManagement />} />
          <Route path="training" element={<TrainingManagement />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="" element={<Navigate to="dashboard" />} />
        </Route>

        {/* Teacher */}
        <Route
          path="/teacher/*"
          element={
            <PrivateRoute role="teacher">
              <TeacherLayout />
            </PrivateRoute>
          }
        >
          <Route path="dashboard" element={<TeacherDashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="performance" element={<Performance />} />
          <Route path="payroll" element={<Payroll />} />
          <Route path="training" element={<Training />} />
          <Route path="help" element={<Help />} />
          <Route path="" element={<Navigate to="dashboard" />} />
        </Route>

       
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;

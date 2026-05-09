import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "../features/auth/pages/LoginPage";
import AdminLayout from "../components/layout/AdminLayout";

import DashboardPage from "../features/dashboard/pages/DashboardPage";

import StudentsPage from "../features/students/pages/StudentsPage";
import CareersPage from "../features/careers/pages/CareersPage";
import CyclesPage from "../features/cycles/pages/CyclesPage";
import CoursesPage from "../features/courses/pages/CoursesPage";
import TeachersPage from "../features/teachers/pages/TeachersPage";
import ClassroomsPage from "../features/classrooms/pages/ClassroomsPage";
import ShiftsPage from "../features/shifts/pages/ShiftsPage";
import SchedulesPage from "../features/schedules/pages/SchedulesPage";
import NoticesPage from "../features/notices/pages/NoticesPage";



function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="cycles" element={<CyclesPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="teachers" element={<TeachersPage />} />
          <Route path="classrooms" element={<ClassroomsPage />} />
          <Route path="shifts" element={<ShiftsPage />} />
          <Route path="schedules" element={<SchedulesPage />} />
          <Route path="notices" element={<NoticesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Router;
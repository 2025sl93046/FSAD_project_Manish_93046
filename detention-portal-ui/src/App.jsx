import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import RoleRoute from './components/RoleRoute';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { useAuth } from './context/AuthContext';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PrisonerList from './pages/prisoners/PrisonerList';
import PrisonerForm from './pages/prisoners/PrisonerForm';
import PrisonerDetail from './pages/prisoners/PrisonerDetail';
import ReleaseDiary from './pages/release/ReleaseDiary';
import DutyList from './pages/duty/DutyList';
import DutyForm from './pages/duty/DutyForm';
import InterviewList from './pages/interviews/InterviewList';
import InterviewForm from './pages/interviews/InterviewForm';
import InOutList from './pages/inout/InOutList';
import InOutForm from './pages/inout/InOutForm';
import Reports from './pages/reports/Reports';
import RegisterUser from './pages/admin/RegisterUser';

import './styles/global.css';

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <div className="site-wrapper">
        <Sidebar />
        <main className="main-content">{children}</main>
      </div>
      <footer className="govt-footer">
        <div>
          © 2026 <strong>Ministry of Home Affairs, Government of India</strong> | All Rights Reserved |
          Criminal Detention Portal (CDP) v2.4.1
        </div>
        <div>
          Designed, Developed &amp; Maintained by <strong>National Informatics Centre (NIC)</strong> |
          <a href="#">Disclaimer</a> | <a href="#">Privacy Policy</a> | <a href="#">Contact Us</a> | <a href="#">Screen Reader Access</a>
        </div>
        <div style={{ color: '#ffff99', fontSize: 9 }}>
          Last Updated: 01/06/2026 | Visitors: 0000284761 | This site is IPv6 compatible
        </div>
      </footer>
    </>
  );
}

function AppRoutes() {
  const { auth } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={auth ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/" element={<Navigate to={auth ? '/dashboard' : '/login'} replace />} />

      <Route path="/dashboard" element={<PrivateRoute><Layout><Dashboard /></Layout></PrivateRoute>} />

      <Route path="/prisoners" element={<PrivateRoute><Layout><PrisonerList /></Layout></PrivateRoute>} />
      <Route path="/prisoners/new" element={<PrivateRoute><Layout><PrisonerForm /></Layout></PrivateRoute>} />
      <Route path="/prisoners/:id" element={<PrivateRoute><Layout><PrisonerDetail /></Layout></PrivateRoute>} />
      <Route path="/prisoners/:id/edit" element={<PrivateRoute><Layout><PrisonerForm /></Layout></PrivateRoute>} />

      <Route path="/releases" element={<PrivateRoute><Layout><ReleaseDiary /></Layout></PrivateRoute>} />

      <Route path="/duty" element={<PrivateRoute><Layout><DutyList /></Layout></PrivateRoute>} />
      <Route path="/duty/new" element={<PrivateRoute><Layout><DutyForm /></Layout></PrivateRoute>} />
      <Route path="/duty/:id/edit" element={<PrivateRoute><Layout><DutyForm /></Layout></PrivateRoute>} />

      <Route path="/interviews" element={<PrivateRoute><Layout><InterviewList /></Layout></PrivateRoute>} />
      <Route path="/interviews/new" element={<PrivateRoute><Layout><InterviewForm /></Layout></PrivateRoute>} />
      <Route path="/interviews/:id/edit" element={<PrivateRoute><Layout><InterviewForm /></Layout></PrivateRoute>} />

      <Route path="/inout" element={<PrivateRoute><Layout><InOutList /></Layout></PrivateRoute>} />
      <Route path="/inout/new" element={<PrivateRoute><Layout><InOutForm /></Layout></PrivateRoute>} />
      <Route path="/inout/:id/edit" element={<PrivateRoute><Layout><InOutForm /></Layout></PrivateRoute>} />

      <Route path="/reports" element={<PrivateRoute><Layout><Reports /></Layout></PrivateRoute>} />

      <Route path="/register-user" element={
        <RoleRoute roles={['ADMIN']}><Layout><RegisterUser /></Layout></RoleRoute>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

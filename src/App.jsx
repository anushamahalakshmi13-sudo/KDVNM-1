import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Auth from './screens/Auth';
import Onboarding from './screens/Onboarding';
import ReportWaste from './screens/ReportWaste';
import SectorAssignment from './screens/SectorAssignment';
import AdminDashboard from './screens/AdminDashboard';
import PublicFeed from './screens/PublicFeed';
import VolunteerNetwork from './screens/VolunteerNetwork';
import Gamification from './screens/Gamification';
import Dashboard from './screens/Dashboard';
import { Home, Camera, Map as MapIcon, Award, Settings, BarChart2 } from 'lucide-react';

const BottomNav = () => {
  const location = useLocation();
  const hideNav = ['/auth'].includes(location.pathname);

  if (hideNav) return null;

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, backgroundColor: 'var(--color-surface)',
      borderTop: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-around', padding: '0.75rem', zIndex: 100
    }}>
      <NavIcon path="/feed" icon={<Home size={24} />} active={location.pathname === '/feed'} label="Feed" />
      <NavIcon path="/report" icon={<Camera size={24} />} active={location.pathname === '/report'} label="Report" />
      <NavIcon path="/dashboard" icon={<BarChart2 size={24} />} active={location.pathname === '/dashboard'} label="City Data" />
      <NavIcon path="/volunteer" icon={<MapIcon size={24} />} active={location.pathname === '/volunteer'} label="Network" />
      <NavIcon path="/profile" icon={<Award size={24} />} active={location.pathname === '/profile'} label="Profile" />
    </nav>
  );
};

const NavIcon = ({ path, icon, active, label }) => {
  return (
    <a href={path} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', color: active ? 'var(--color-primary)' : 'var(--color-text-light)', gap: '0.25rem' }}>
      {icon}
      <span style={{ fontSize: '0.625rem', fontWeight: 500 }}>{label}</span>
    </a>
  );
};

function App() {
  return (
    <Router>
      <div style={{ paddingBottom: '70px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/auth" replace />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/report" element={<ReportWaste />} />
          <Route path="/assignment" element={<SectorAssignment />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/feed" element={<PublicFeed />} />
          <Route path="/volunteer" element={<VolunteerNetwork />} />
          <Route path="/profile" element={<Gamification />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        <BottomNav />
      </div>
    </Router>
  );
}

export default App;

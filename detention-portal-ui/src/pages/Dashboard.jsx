import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../api/axios';

export default function Dashboard() {
  const [stats, setStats] = useState({ active: 0, released: 0, releasingToday: 0, interviews: 0 });
  const location = useLocation();

  useEffect(() => {
    const safeGet = (url) => api.get(url).catch(() => ({ data: [] }));
    Promise.all([
      safeGet('/api/reports/prisoners/active'),
      safeGet('/api/reports/prisoners/released'),
      safeGet('/api/releases/today'),
      safeGet('/api/interviews'),
    ]).then(([active, released, today, interviews]) => {
      setStats({
        active: active.data.length,
        released: released.data.length,
        releasingToday: today.data.length,
        interviews: interviews.data.filter(i => i.status === 'PENDING').length,
      });
    });
  }, [location.pathname]);

  return (
    <div>
      <div className="page-title">Dashboard</div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.active}</div>
          <div className="stat-label">Active Prisoners</div>
        </div>
        <div className="stat-card green">
          <div className="stat-number">{stats.released}</div>
          <div className="stat-label">Released</div>
        </div>
        <div className="stat-card red">
          <div className="stat-number">{stats.releasingToday}</div>
          <div className="stat-label">Releasing Today</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-number">{stats.interviews}</div>
          <div className="stat-label">Pending Interviews</div>
        </div>
      </div>
      <div className="card">
        <p style={{ color: '#666', fontSize: '0.9rem' }}>
          Welcome to the Criminal Detention Portal. Use the sidebar to navigate modules.
        </p>
      </div>
    </div>
  );
}

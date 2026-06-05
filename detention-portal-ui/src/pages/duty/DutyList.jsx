import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../../api/axios';

export default function DutyList() {
  const [duties, setDuties] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => { fetchAll(); }, [location.pathname]);
  async function fetchAll() { const r = await api.get('/api/duty'); setDuties(r.data); }

  async function handleDelete(id) {
    if (!window.confirm('Delete this duty entry?')) return;
    await api.delete(`/api/duty/${id}`);
    fetchAll();
  }

  return (
    <div>
      <div className="page-title">Duty Register</div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
          <button className="btn btn-primary" onClick={() => navigate('/duty/new')}>+ Add Entry</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Officer</th><th>Location</th><th>Purpose</th><th>Date</th><th>Check In</th><th>Check Out</th><th>Remarks</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {duties.map(d => (
                <tr key={d.id}>
                  <td>{d.officer?.fullName || d.officer?.username}</td>
                  <td>{d.location}</td><td>{d.purpose}</td><td>{d.dutyDate}</td>
                  <td>{d.checkIn || '—'}</td><td>{d.checkOut || '—'}</td><td>{d.remarks || '—'}</td>
                  <td>
                    <div className="table-actions">
                      <button className="btn btn-sm btn-warning" onClick={() => navigate(`/duty/${d.id}/edit`)}>Edit</button>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(d.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {duties.length === 0 && <tr><td colSpan={8} style={{ textAlign: 'center', color: '#999' }}>No duty entries.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

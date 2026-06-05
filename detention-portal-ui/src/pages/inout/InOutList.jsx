import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../../api/axios';

const TYPE_COLORS = { IN: 'in', OUT: 'out', COURT: 'court' };

export default function InOutList() {
  const [movements, setMovements] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => { fetchAll(); }, [location.pathname]);
  async function fetchAll() {
    const r = await api.get('/api/inout');
    setMovements(filter !== 'ALL' ? r.data.filter(m => m.movementType === filter) : r.data);
  }
  useEffect(() => { fetchAll(); }, [filter]);

  return (
    <div>
      <div className="page-title">In-Out Register</div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {['ALL', 'IN', 'OUT'].map(f => (
              <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/inout/new')}>+ Record Movement</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Prisoner</th><th>Type</th><th>Reason</th><th>Moved By</th><th>Movement Time</th><th>Return Time</th><th>Remarks</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {movements.map(m => (
                <tr key={m.id}>
                  <td>{m.prisoner?.name}</td>
                  <td><span className={`badge badge-${TYPE_COLORS[m.movementType]}`}>{m.movementType}</span></td>
                  <td>{m.reason}</td><td>{m.movedBy}</td>
                  <td>{m.movementDateTime?.replace('T', ' ')}</td>
                  <td>{m.returnDateTime?.replace('T', ' ') || '—'}</td>
                  <td>{m.remarks || '—'}</td>
                  <td><button className="btn btn-sm btn-warning" onClick={() => navigate(`/inout/${m.id}/edit`)}>Edit</button></td>
                </tr>
              ))}
              {movements.length === 0 && <tr><td colSpan={8} style={{ textAlign: 'center', color: '#999' }}>No movements found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

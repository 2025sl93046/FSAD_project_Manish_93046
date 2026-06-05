import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../../api/axios';

export default function PrisonerList() {
  const [prisoners, setPrisoners] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => { fetchAll(); }, [location.pathname]);

  async function fetchAll() {
    const res = await api.get('/api/prisoners');
    setPrisoners(res.data);
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this prisoner?')) return;
    await api.delete(`/api/prisoners/${id}`);
    fetchAll();
  }

  const filtered = prisoners.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.caseNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="page-title">Prisoners</div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
          <input
            placeholder="Search by name or case number…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ padding: '8px 10px', border: '1px solid #cdd3da', borderRadius: 5, width: 280 }}
          />
          <button className="btn btn-primary" onClick={() => navigate('/prisoners/new')}>+ Add Prisoner</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Case No.</th><th>Name</th><th>Gender</th>
                <th>Admitted</th><th>Release Date</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>{p.caseNumber}</td>
                  <td>{p.name}</td>
                  <td>{p.gender}</td>
                  <td>{p.admissionDate}</td>
                  <td>{p.expectedReleaseDate || '—'}</td>
                  <td><span className={`badge badge-${p.status?.toLowerCase()}`}>{p.status}</span></td>
                  <td>
                    <div className="table-actions">
                      <button className="btn btn-sm btn-info" onClick={() => navigate(`/prisoners/${p.id}`)}>View</button>
                      <button className="btn btn-sm btn-warning" onClick={() => navigate(`/prisoners/${p.id}/edit`)}>Edit</button>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={7} style={{ textAlign: 'center', color: '#999' }}>No prisoners found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

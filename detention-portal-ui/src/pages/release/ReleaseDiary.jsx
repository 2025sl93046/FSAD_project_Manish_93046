import { useEffect, useState } from 'react';
import api from '../../api/axios';

const today = new Date().toISOString().split('T')[0];

export default function ReleaseDiary() {
  const [view, setView] = useState('today');
  const [prisoners, setPrisoners] = useState([]);
  const [range, setRange] = useState({ from: today, to: today });
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchData(); }, [view]);

  async function fetchData() {
    setLoading(true);
    try {
      let res;
      if (view === 'today') res = await api.get('/api/releases/today');
      else if (view === 'week') res = await api.get('/api/releases/week');
      else res = await api.get(`/api/releases/range?from=${range.from}&to=${range.to}`);
      setPrisoners(res.data);
    } finally { setLoading(false); }
  }

  return (
    <div>
      <div className="page-title">Release Diary</div>
      <div className="card">
        <div className="filter-bar">
          {['today', 'week', 'range'].map(v => (
            <button key={v} className={`btn ${view === v ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setView(v)}>
              {v === 'today' ? 'Today' : v === 'week' ? 'This Week' : 'Custom Range'}
            </button>
          ))}
          {view === 'range' && (
            <>
              <div className="form-group">
                <label>From</label>
                <input type="date" value={range.from} onChange={e => setRange({ ...range, from: e.target.value })} />
              </div>
              <div className="form-group">
                <label>To</label>
                <input type="date" value={range.to} onChange={e => setRange({ ...range, to: e.target.value })} />
              </div>
              <button className="btn btn-primary" onClick={fetchData}>Search</button>
            </>
          )}
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Case No.</th><th>Name</th><th>Gender</th><th>Admission Date</th><th>Release Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {loading && <tr><td colSpan={6} style={{ textAlign: 'center' }}>Loading…</td></tr>}
              {!loading && prisoners.map(p => (
                <tr key={p.id}>
                  <td>{p.caseNumber}</td><td>{p.name}</td><td>{p.gender}</td>
                  <td>{p.admissionDate}</td><td>{p.expectedReleaseDate}</td>
                  <td><span className={`badge badge-${p.status?.toLowerCase()}`}>{p.status}</span></td>
                </tr>
              ))}
              {!loading && prisoners.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', color: '#999' }}>No prisoners to release in this period.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

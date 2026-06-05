import { useState } from 'react';
import api from '../../api/axios';

const today = new Date().toISOString().split('T')[0];
const [yr, mo] = today.split('-');

export default function Reports() {
  const [tab, setTab] = useState('daily');
  const [data, setData] = useState([]);
  const [date, setDate] = useState(today);
  const [year, setYear] = useState(yr);
  const [month, setMonth] = useState(mo);
  const [loading, setLoading] = useState(false);

  async function fetchReport() {
    setLoading(true);
    try {
      let res;
      if (tab === 'daily') res = await api.get(`/api/reports/release/daily?date=${date}`);
      else if (tab === 'monthly') res = await api.get(`/api/reports/release/monthly?year=${year}&month=${month}`);
      else if (tab === 'active') res = await api.get('/api/reports/prisoners/active');
      else res = await api.get('/api/reports/prisoners/released');
      setData(res.data);
    } finally { setLoading(false); }
  }

  return (
    <div>
      <div className="page-title">Reports</div>
      <div className="tabs">
        {[['daily', 'Daily Release'], ['monthly', 'Monthly Release'], ['active', 'Active Prisoners'], ['released', 'Released Prisoners']].map(([key, label]) => (
          <button key={key} className={`tab-btn ${tab === key ? 'active' : ''}`} onClick={() => { setTab(key); setData([]); }}>{label}</button>
        ))}
      </div>

      <div className="card">
        <div className="filter-bar">
          {tab === 'daily' && (
            <div className="form-group"><label>Date</label><input type="date" value={date} onChange={e => setDate(e.target.value)} /></div>
          )}
          {tab === 'monthly' && (
            <>
              <div className="form-group"><label>Year</label><input type="number" value={year} onChange={e => setYear(e.target.value)} style={{ width: 90 }} /></div>
              <div className="form-group"><label>Month</label>
                <select value={month} onChange={e => setMonth(e.target.value)}>
                  {['01','02','03','04','05','06','07','08','09','10','11','12'].map(m => (
                    <option key={m} value={m}>{new Date(2000, +m - 1).toLocaleString('default', { month: 'long' })}</option>
                  ))}
                </select>
              </div>
            </>
          )}
          <button className="btn btn-primary" onClick={fetchReport}>Generate Report</button>
        </div>

        {data.length > 0 && (
          <div style={{ marginBottom: 10, fontSize: '0.88rem', color: '#555' }}>{data.length} record(s) found.</div>
        )}

        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Case No.</th><th>Name</th><th>Gender</th><th>Admission Date</th><th>Release Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {loading && <tr><td colSpan={6} style={{ textAlign: 'center' }}>Loading…</td></tr>}
              {!loading && data.map(p => (
                <tr key={p.id}>
                  <td>{p.caseNumber}</td><td>{p.name}</td><td>{p.gender}</td>
                  <td>{p.admissionDate}</td><td>{p.expectedReleaseDate || '—'}</td>
                  <td><span className={`badge badge-${p.status?.toLowerCase()}`}>{p.status}</span></td>
                </tr>
              ))}
              {!loading && data.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', color: '#999' }}>Click "Generate Report" to load data.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

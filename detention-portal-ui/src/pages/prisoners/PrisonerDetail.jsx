import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';

export default function PrisonerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prisoner, setPrisoner] = useState(null);
  const [crimes, setCrimes] = useState([]);
  const [articles, setArticles] = useState([]);
  const [tab, setTab] = useState('info');
  const [crimeForm, setCrimeForm] = useState({ crimeType: '', description: '', courtName: '', firNumber: '', dateOfCrime: '', section: '' });
  const [articleForm, setArticleForm] = useState({ articleName: '', quantity: 1, description: '' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api.get(`/api/prisoners/${id}`).then(r => setPrisoner(r.data));
    api.get(`/api/prisoners/${id}/crime`).then(r => setCrimes(r.data));
    api.get(`/api/prisoners/${id}/articles`).then(r => setArticles(r.data));
  }, [id]);

  async function addCrime(e) {
    e.preventDefault();
    await api.post(`/api/prisoners/${id}/crime`, crimeForm);
    const r = await api.get(`/api/prisoners/${id}/crime`);
    setCrimes(r.data);
    setCrimeForm({ crimeType: '', description: '', courtName: '', firNumber: '', dateOfCrime: '', section: '' });
    setMsg('Crime detail added.');
  }

  async function addArticle(e) {
    e.preventDefault();
    await api.post(`/api/prisoners/${id}/articles`, articleForm);
    const r = await api.get(`/api/prisoners/${id}/articles`);
    setArticles(r.data);
    setArticleForm({ articleName: '', quantity: 1, description: '' });
    setMsg('Article added.');
  }

  if (!prisoner) return <div className="card">Loading…</div>;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
        <div className="page-title" style={{ margin: 0 }}>{prisoner.name}</div>
        <span className={`badge badge-${prisoner.status?.toLowerCase()}`}>{prisoner.status}</span>
        <button className="btn btn-sm btn-warning" onClick={() => navigate(`/prisoners/${id}/edit`)}>Edit</button>
        <button className="btn btn-sm btn-secondary" onClick={() => navigate('/prisoners')}>Back</button>
      </div>

      {msg && <div className="alert alert-success">{msg}</div>}

      <div className="tabs">
        {['info', 'crime', 'articles'].map(t => (
          <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t === 'info' ? 'Personal Info' : t === 'crime' ? 'Crime Details' : 'Surrendered Articles'}
          </button>
        ))}
      </div>

      {tab === 'info' && (
        <div className="card">
          <div className="form-grid">
            {[
              ['Case Number', prisoner.caseNumber], ['Date of Birth', prisoner.dateOfBirth],
              ['Gender', prisoner.gender], ['Admission Date', prisoner.admissionDate],
              ['Expected Release', prisoner.expectedReleaseDate || '—'], ['Address', prisoner.address],
            ].map(([label, val]) => (
              <div key={label} className="form-group">
                <label>{label}</label>
                <div style={{ padding: '8px 0', fontSize: '0.9rem' }}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'crime' && (
        <>
          <div className="card">
            <div style={{ fontWeight: 700, marginBottom: 14, color: '#1a3c5e' }}>Add Crime Detail</div>
            <form onSubmit={addCrime}>
              <div className="form-grid">
                <div className="form-group"><label>Crime Type</label><input value={crimeForm.crimeType} onChange={e => setCrimeForm({ ...crimeForm, crimeType: e.target.value })} required /></div>
                <div className="form-group"><label>FIR Number</label><input value={crimeForm.firNumber} onChange={e => setCrimeForm({ ...crimeForm, firNumber: e.target.value })} /></div>
                <div className="form-group"><label>Date of Crime</label><input type="date" value={crimeForm.dateOfCrime} onChange={e => setCrimeForm({ ...crimeForm, dateOfCrime: e.target.value })} /></div>
                <div className="form-group"><label>Court Name</label><input value={crimeForm.courtName} onChange={e => setCrimeForm({ ...crimeForm, courtName: e.target.value })} /></div>
                <div className="form-group"><label>Section</label><input value={crimeForm.section} onChange={e => setCrimeForm({ ...crimeForm, section: e.target.value })} /></div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}><label>Description</label><textarea rows={2} value={crimeForm.description} onChange={e => setCrimeForm({ ...crimeForm, description: e.target.value })} /></div>
              </div>
              <div className="form-actions"><button className="btn btn-primary">Add Crime</button></div>
            </form>
          </div>
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead><tr><th>Type</th><th>FIR</th><th>Section</th><th>Court</th><th>Date</th><th>Description</th></tr></thead>
                <tbody>
                  {crimes.map(c => (
                    <tr key={c.id}><td>{c.crimeType}</td><td>{c.firNumber}</td><td>{c.section}</td><td>{c.courtName}</td><td>{c.dateOfCrime}</td><td>{c.description}</td></tr>
                  ))}
                  {crimes.length === 0 && <tr><td colSpan={6} style={{ textAlign: 'center', color: '#999' }}>No crime details.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === 'articles' && (
        <>
          <div className="card">
            <div style={{ fontWeight: 700, marginBottom: 14, color: '#1a3c5e' }}>Add Surrendered Article</div>
            <form onSubmit={addArticle}>
              <div className="form-grid">
                <div className="form-group"><label>Article Name</label><input value={articleForm.articleName} onChange={e => setArticleForm({ ...articleForm, articleName: e.target.value })} required /></div>
                <div className="form-group"><label>Quantity</label><input type="number" min={1} value={articleForm.quantity} onChange={e => setArticleForm({ ...articleForm, quantity: e.target.value })} /></div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}><label>Description</label><textarea rows={2} value={articleForm.description} onChange={e => setArticleForm({ ...articleForm, description: e.target.value })} /></div>
              </div>
              <div className="form-actions"><button className="btn btn-primary">Add Article</button></div>
            </form>
          </div>
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead><tr><th>Article</th><th>Quantity</th><th>Description</th></tr></thead>
                <tbody>
                  {articles.map(a => (
                    <tr key={a.id}><td>{a.articleName}</td><td>{a.quantity}</td><td>{a.description}</td></tr>
                  ))}
                  {articles.length === 0 && <tr><td colSpan={3} style={{ textAlign: 'center', color: '#999' }}>No articles.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

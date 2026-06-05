import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';

const empty = { visitorName: '', relationship: '', visitorContact: '', requestDate: '' };

export default function InterviewForm() {
  const { id } = useParams();
  const isEdit = !!id && id !== 'new';
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [prisonerId, setPrisonerId] = useState('');
  const [prisoners, setPrisoners] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/prisoners').then(r => setPrisoners(r.data));
    if (isEdit) {
      api.get(`/api/interviews/${id}`).then(r => {
        const i = r.data;
        setForm({ visitorName: i.visitorName, relationship: i.relationship, visitorContact: i.visitorContact || '', requestDate: i.requestDate });
        setPrisonerId(i.prisoner?.id || '');
      });
    }
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      if (isEdit) await api.put(`/api/interviews/${id}`, form);
      else await api.post(`/api/interviews?prisonerId=${prisonerId}`, form);
      navigate('/interviews');
    } catch (err) { setError(err.response?.data?.error || 'Save failed'); }
  }

  const set = f => e => setForm({ ...form, [f]: e.target.value });

  return (
    <div>
      <div className="page-title">{isEdit ? 'Edit Interview Request' : 'New Interview Request'}</div>
      <div className="card" style={{ maxWidth: 560 }}>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {!isEdit && (
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Prisoner</label>
                <select value={prisonerId} onChange={e => setPrisonerId(e.target.value)} required>
                  <option value="">-- Select Prisoner --</option>
                  {prisoners.map(p => <option key={p.id} value={p.id}>{p.name} ({p.caseNumber})</option>)}
                </select>
              </div>
            )}
            <div className="form-group"><label>Visitor Name</label><input value={form.visitorName} onChange={set('visitorName')} required /></div>
            <div className="form-group"><label>Relationship</label><input value={form.relationship} onChange={set('relationship')} required /></div>
            <div className="form-group"><label>Contact Number</label><input value={form.visitorContact} onChange={set('visitorContact')} /></div>
            <div className="form-group"><label>Request Date</label><input type="date" value={form.requestDate} onChange={set('requestDate')} required /></div>
          </div>
          <div className="form-actions">
            <button className="btn btn-primary">{isEdit ? 'Update' : 'Submit Request'}</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/interviews')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

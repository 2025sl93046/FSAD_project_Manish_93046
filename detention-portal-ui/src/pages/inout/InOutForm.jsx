import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';

const empty = { movementType: 'IN', reason: '', movedBy: '', movementDateTime: '', returnDateTime: '', remarks: '' };

export default function InOutForm() {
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
      api.get(`/api/inout/${id}`).then(r => {
        const m = r.data;
        setForm({
          movementType: m.movementType,
          reason: m.reason || '',
          movedBy: m.movedBy || '',
          movementDateTime: m.movementDateTime?.slice(0, 16) || '',
          returnDateTime: m.returnDateTime?.slice(0, 16) || '',
          remarks: m.remarks || '',
        });
        setPrisonerId(m.prisoner?.id || '');
      });
    }
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const payload = { ...form, movementDateTime: form.movementDateTime + ':00', returnDateTime: form.returnDateTime ? form.returnDateTime + ':00' : null };
      if (isEdit) await api.put(`/api/inout/${id}`, payload);
      else await api.post(`/api/inout?prisonerId=${prisonerId}`, payload);
      navigate('/inout');
    } catch (err) { setError(err.response?.data?.error || 'Save failed'); }
  }

  const set = f => e => setForm({ ...form, [f]: e.target.value });

  return (
    <div>
      <div className="page-title">{isEdit ? 'Edit Movement' : 'Record Movement'}</div>
      <div className="card" style={{ maxWidth: 600 }}>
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
            <div className="form-group">
              <label>Movement Type</label>
              <select value={form.movementType} onChange={set('movementType')}>
                <option>IN</option><option>OUT</option>
              </select>
            </div>
            <div className="form-group"><label>Moved By</label><input value={form.movedBy} onChange={set('movedBy')} /></div>
            <div className="form-group"><label>Movement Date & Time</label><input type="datetime-local" value={form.movementDateTime} onChange={set('movementDateTime')} required /></div>
            <div className="form-group"><label>Return Date & Time</label><input type="datetime-local" value={form.returnDateTime} onChange={set('returnDateTime')} /></div>
            <div className="form-group" style={{ gridColumn: '1/-1' }}><label>Reason</label><textarea rows={2} value={form.reason} onChange={set('reason')} /></div>
            <div className="form-group" style={{ gridColumn: '1/-1' }}><label>Remarks</label><textarea rows={2} value={form.remarks} onChange={set('remarks')} /></div>
          </div>
          <div className="form-actions">
            <button className="btn btn-primary">{isEdit ? 'Update' : 'Record'}</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/inout')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

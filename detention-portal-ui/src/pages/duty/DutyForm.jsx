import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';

const empty = { location: '', purpose: '', dutyDate: '', checkIn: '', checkOut: '', remarks: '' };

export default function DutyForm() {
  const { id } = useParams();
  const isEdit = !!id && id !== 'new';
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [officers, setOfficers] = useState([]);
  const [officerId, setOfficerId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/duty').then(r => {
      const seen = new Set();
      const offs = [];
      r.data.forEach(d => { if (d.officer && !seen.has(d.officer.id)) { seen.add(d.officer.id); offs.push(d.officer); } });
      setOfficers(offs);
    });
    if (isEdit) {
      api.get(`/api/duty/${id}`).then(r => {
        const d = r.data;
        setForm({ location: d.location, purpose: d.purpose, dutyDate: d.dutyDate, checkIn: d.checkIn || '', checkOut: d.checkOut || '', remarks: d.remarks || '' });
        setOfficerId(d.officer?.id || '');
      });
    }
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      if (isEdit) await api.put(`/api/duty/${id}`, form);
      else await api.post(`/api/duty?officerId=${officerId}`, form);
      navigate('/duty');
    } catch (err) { setError(err.response?.data?.error || 'Save failed'); }
  }

  const set = f => e => setForm({ ...form, [f]: e.target.value });

  return (
    <div>
      <div className="page-title">{isEdit ? 'Edit Duty Entry' : 'Add Duty Entry'}</div>
      <div className="card" style={{ maxWidth: 600 }}>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {!isEdit && (
              <div className="form-group">
                <label>Officer ID</label>
                <input type="number" value={officerId} onChange={e => setOfficerId(e.target.value)} required placeholder="Enter officer user ID" />
              </div>
            )}
            <div className="form-group"><label>Location</label><input value={form.location} onChange={set('location')} required /></div>
            <div className="form-group"><label>Duty Date</label><input type="date" value={form.dutyDate} onChange={set('dutyDate')} required /></div>
            <div className="form-group"><label>Check In Time</label><input type="time" value={form.checkIn} onChange={set('checkIn')} /></div>
            <div className="form-group"><label>Check Out Time</label><input type="time" value={form.checkOut} onChange={set('checkOut')} /></div>
            <div className="form-group" style={{ gridColumn: '1/-1' }}><label>Purpose</label><textarea rows={2} value={form.purpose} onChange={set('purpose')} required /></div>
            <div className="form-group" style={{ gridColumn: '1/-1' }}><label>Remarks</label><textarea rows={2} value={form.remarks} onChange={set('remarks')} /></div>
          </div>
          <div className="form-actions">
            <button className="btn btn-primary">{isEdit ? 'Update' : 'Add Entry'}</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/duty')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

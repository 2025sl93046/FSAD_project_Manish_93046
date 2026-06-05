import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';

const empty = {
  name: '', dateOfBirth: '', gender: 'Male', address: '',
  caseNumber: '', admissionDate: '', expectedReleaseDate: '',
  photoUrl: '', status: 'ACTIVE',
};

export default function PrisonerForm() {
  const { id } = useParams();
  const isEdit = !!id && id !== 'new';
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      api.get(`/api/prisoners/${id}`).then(r => setForm({
        ...r.data,
        dateOfBirth: r.data.dateOfBirth || '',
        admissionDate: r.data.admissionDate || '',
        expectedReleaseDate: r.data.expectedReleaseDate || '',
      }));
    }
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      if (isEdit) await api.put(`/api/prisoners/${id}`, form);
      else await api.post('/api/prisoners', form);
      navigate('/prisoners');
    } catch (err) {
      setError(err.response?.data?.error || 'Save failed');
    }
  }

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div>
      <div className="page-title">{isEdit ? 'Edit Prisoner' : 'Add Prisoner'}</div>
      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input value={form.name} onChange={set('name')} required />
            </div>
            <div className="form-group">
              <label>Case Number</label>
              <input value={form.caseNumber} onChange={set('caseNumber')} required />
            </div>
            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" value={form.dateOfBirth} onChange={set('dateOfBirth')} required />
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select value={form.gender} onChange={set('gender')}>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Admission Date</label>
              <input type="date" value={form.admissionDate} onChange={set('admissionDate')} required />
            </div>
            <div className="form-group">
              <label>Expected Release Date</label>
              <input type="date" value={form.expectedReleaseDate} onChange={set('expectedReleaseDate')} />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={form.status} onChange={set('status')}>
                <option>ACTIVE</option><option>RELEASED</option><option>TRANSFERRED</option>
              </select>
            </div>
            <div className="form-group">
              <label>Photo URL</label>
              <input value={form.photoUrl || ''} onChange={set('photoUrl')} placeholder="Optional" />
            </div>
            <div className="form-group" style={{ gridColumn: '1/-1' }}>
              <label>Address</label>
              <textarea rows={2} value={form.address} onChange={set('address')} />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-primary">{isEdit ? 'Update' : 'Add Prisoner'}</button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/prisoners')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

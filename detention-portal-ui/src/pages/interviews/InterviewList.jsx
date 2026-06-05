import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../../api/axios';

const STATUS_COLORS = { PENDING: 'pending', APPROVED: 'approved', REJECTED: 'rejected', COMPLETED: 'completed' };

export default function InterviewList() {
  const [interviews, setInterviews] = useState([]);
  const [statusModal, setStatusModal] = useState(null);
  const [statusForm, setStatusForm] = useState({ status: 'APPROVED', scheduledDate: '', remarks: '' });
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => { fetchAll(); }, [location.pathname]);
  async function fetchAll() { const r = await api.get('/api/interviews'); setInterviews(r.data); }

  async function updateStatus(e) {
    e.preventDefault();
    await api.put(`/api/interviews/${statusModal}/status`, statusForm);
    setStatusModal(null);
    fetchAll();
  }

  return (
    <div>
      <div className="page-title">Interview Requests</div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
          <button className="btn btn-primary" onClick={() => navigate('/interviews/new')}>+ New Request</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Prisoner</th><th>Visitor</th><th>Relationship</th><th>Contact</th><th>Request Date</th><th>Scheduled</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {interviews.map(i => (
                <tr key={i.id}>
                  <td>{i.prisoner?.name}</td>
                  <td>{i.visitorName}</td><td>{i.relationship}</td>
                  <td>{i.visitorContact || '—'}</td>
                  <td>{i.requestDate}</td><td>{i.scheduledDate || '—'}</td>
                  <td><span className={`badge badge-${STATUS_COLORS[i.status]}`}>{i.status}</span></td>
                  <td>
                    <div className="table-actions">
                      <button className="btn btn-sm btn-info" onClick={() => { setStatusModal(i.id); setStatusForm({ status: 'APPROVED', scheduledDate: '', remarks: '' }); }}>Status</button>
                      <button className="btn btn-sm btn-warning" onClick={() => navigate(`/interviews/${i.id}/edit`)}>Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
              {interviews.length === 0 && <tr><td colSpan={8} style={{ textAlign: 'center', color: '#999' }}>No interview requests.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {statusModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-title">📝 Update Interview Status</div>
            <form onSubmit={updateStatus}>
              <div className="form-group" style={{ marginBottom: 12 }}>
                <label>Status</label>
                <select value={statusForm.status} onChange={e => setStatusForm({ ...statusForm, status: e.target.value })}>
                  <option>APPROVED</option><option>REJECTED</option><option>COMPLETED</option><option>PENDING</option>
                </select>
              </div>
              <div className="form-group" style={{ marginBottom: 12 }}>
                <label>Scheduled Date</label>
                <input type="date" value={statusForm.scheduledDate} onChange={e => setStatusForm({ ...statusForm, scheduledDate: e.target.value })} />
              </div>
              <div className="form-group" style={{ marginBottom: 16 }}>
                <label>Remarks</label>
                <textarea rows={2} value={statusForm.remarks} onChange={e => setStatusForm({ ...statusForm, remarks: e.target.value })} />
              </div>
              <div className="form-actions">
                <button className="btn btn-primary">Update</button>
                <button type="button" className="btn btn-secondary" onClick={() => setStatusModal(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

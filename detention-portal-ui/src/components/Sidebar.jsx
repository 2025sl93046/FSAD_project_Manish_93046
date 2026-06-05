import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { auth } = useAuth();
  if (!auth) return null;

  const isAdmin = auth.role === 'ADMIN';
  const isReadOnly = auth.role === 'GOVERNMENT' || auth.role === 'POLICE';

  return (
    <aside className="sidebar">
      <div className="sidebar-heading">📋 Main Menu</div>
      <ul>
        <li><NavLink to="/dashboard">Home / Dashboard</NavLink></li>
        {!isReadOnly && (
          <>
            <li><NavLink to="/prisoners">Prisoner Register</NavLink></li>
            <li><NavLink to="/releases">Release Diary</NavLink></li>
            <li><NavLink to="/duty">Duty Register</NavLink></li>
            <li><NavLink to="/interviews">Interview Requests</NavLink></li>
            <li><NavLink to="/inout">In-Out Register</NavLink></li>
          </>
        )}
        <li><NavLink to="/reports">Reports / MIS</NavLink></li>
        {isAdmin && <li><NavLink to="/register-user">User Management</NavLink></li>}
      </ul>
      <div className="sidebar-notice">
        ⚠️ <strong>Note:</strong> All data entered is subject to verification. Misuse of portal will attract disciplinary action as per service rules.
        <br /><br />
        🕐 Session expires in 30 minutes of inactivity.
      </div>
    </aside>
  );
}

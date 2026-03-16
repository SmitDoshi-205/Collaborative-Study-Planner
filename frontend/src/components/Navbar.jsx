import { useAuth } from '../context/AuthContext';
import { FiHome, FiCalendar, FiUsers, FiBarChart2, FiLogOut } from 'react-icons/fi';

export default function Navbar({ activeTab, setActiveTab }) {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-brand">📚 StudyPlanner</div>
      <div className="nav-links">
        {[['dashboard','Dashboard',<FiHome/>],['schedule','Add Schedule',<FiCalendar/>],
          ['groups','Study Groups',<FiUsers/>],['progress','Progress',<FiBarChart2/>]].map(([tab, label, icon]) => (
          <button key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)}>
            {icon} {label}
          </button>
        ))}
      </div>
      <div className="nav-user">
        <span>👋 {user?.name}</span>
        <button onClick={logout}><FiLogOut /> Logout</button>
      </div>
    </nav>
  );
}
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Dashboard({ refresh }) {
  const [schedules, setSchedules] = useState([]);
  const { token } = useAuth();

  useEffect(() => {
    axios.get('http://localhost:5000/api/schedules', {
      headers: { 'x-auth-token': token }
    }).then(res => setSchedules(res.data))
      .catch(() => toast.error('Failed to load schedules'));
  }, [refresh]);

  const toggleComplete = async (id, completed) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/schedules/${id}`,
        { completed: !completed }, { headers: { 'x-auth-token': token } });
      setSchedules(prev => prev.map(s => s._id === id ? res.data : s));
    } catch { toast.error('Update failed'); }
  };

  const deleteSchedule = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/schedules/${id}`,
        { headers: { 'x-auth-token': token } });
      setSchedules(prev => prev.filter(s => s._id !== id));
      toast.success('Deleted');
    } catch { toast.error('Delete failed'); }
  };

  const upcoming = schedules.filter(s => !s.completed);
  const done = schedules.filter(s => s.completed);

  return (
    <div className="dashboard">
      <h2>📅 My Study Schedule</h2>
      <div className="stats-bar">
        <div className="stat"><span>{schedules.length}</span>Total</div>
        <div className="stat"><span>{upcoming.length}</span>Pending</div>
        <div className="stat"><span>{done.length}</span>Completed</div>
      </div>
      {schedules.length === 0 ? <p className="empty">No schedules yet. Add one!</p> :
        <div className="schedule-list">
          {schedules.map(s => (
            <div key={s._id} className={`schedule-card ${s.completed ? 'done' : ''}`}>
              <div className="card-left">
                <input type="checkbox" checked={s.completed}
                  onChange={() => toggleComplete(s._id, s.completed)} />
                <div>
                  <h3>{s.title}</h3>
                  <p>📖 {s.subject} | ⏱ {s.duration} mins | 📆 {new Date(s.date).toLocaleDateString()}</p>
                  {s.notes && <p className="notes">📝 {s.notes}</p>}
                </div>
              </div>
              <button className="delete-btn" onClick={() => deleteSchedule(s._id)}>🗑</button>
            </div>
          ))}
        </div>
      }
    </div>
  );
}
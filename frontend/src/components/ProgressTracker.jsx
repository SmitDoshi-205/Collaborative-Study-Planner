import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function ProgressTracker({ refresh }) {
  const [schedules, setSchedules] = useState([]);
  const { token } = useAuth();

  useEffect(() => {
    axios.get('http://localhost:5000/api/schedules', { headers: { 'x-auth-token': token } })
      .then(res => setSchedules(res.data));
  }, [refresh]);

  const total = schedules.length;
  const completed = schedules.filter(s => s.completed).length;
  const percent = total ? Math.round((completed / total) * 100) : 0;
  const totalMins = schedules.filter(s => s.completed).reduce((acc, s) => acc + s.duration, 0);

  const bySubject = schedules.reduce((acc, s) => {
    acc[s.subject] = acc[s.subject] || { total: 0, done: 0 };
    acc[s.subject].total++;
    if (s.completed) acc[s.subject].done++;
    return acc;
  }, {});

  return (
    <div className="progress-container">
      <h2>📊 Progress Tracker</h2>
      <div className="progress-stats">
        <div className="big-stat"><span>{percent}%</span>Overall</div>
        <div className="big-stat"><span>{completed}/{total}</span>Sessions Done</div>
        <div className="big-stat"><span>{Math.round(totalMins/60)}h {totalMins%60}m</span>Study Time</div>
      </div>
      <div className="progress-bar-wrap">
        <div className="progress-bar" style={{ width: `${percent}%` }}></div>
      </div>
      <h3>By Subject</h3>
      <div className="subject-list">
        {Object.entries(bySubject).map(([subj, val]) => (
          <div key={subj} className="subject-row">
            <span>{subj}</span>
            <div className="subject-bar-wrap">
              <div className="subject-bar" style={{ width: `${Math.round((val.done/val.total)*100)}%` }}></div>
            </div>
            <span>{val.done}/{val.total}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function ScheduleForm({ onSave }) {
  const [form, setForm] = useState({ title: '', subject: '', date: '', duration: '', notes: '' });
  const { token } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/schedules', form,
        { headers: { 'x-auth-token': token } });
      toast.success('Schedule added!');
      setForm({ title: '', subject: '', date: '', duration: '', notes: '' });
      onSave();
    } catch { toast.error('Failed to save'); }
  };

  return (
    <div className="form-container">
      <h2>➕ Add Study Session</h2>
      <form onSubmit={handleSubmit} className="study-form">
        <div className="form-group">
          <label>Session Title</label>
          <input placeholder="e.g. Chapter 5 Revision" value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })} required />
        </div>
        <div className="form-group">
          <label>Subject</label>
          <input placeholder="e.g. Mathematics" value={form.subject}
            onChange={e => setForm({ ...form, subject: e.target.value })} required />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Date</label>
            <input type="datetime-local" value={form.date}
              onChange={e => setForm({ ...form, date: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Duration (mins)</label>
            <input type="number" placeholder="60" value={form.duration}
              onChange={e => setForm({ ...form, duration: e.target.value })} required />
          </div>
        </div>
        <div className="form-group">
          <label>Notes (optional)</label>
          <textarea placeholder="Any notes..." value={form.notes}
            onChange={e => setForm({ ...form, notes: e.target.value })} />
        </div>
        <button type="submit" className="submit-btn">Save Session</button>
      </form>
    </div>
  );
}
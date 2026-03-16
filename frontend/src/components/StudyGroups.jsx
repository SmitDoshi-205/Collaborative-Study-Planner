import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function StudyGroups() {
  const [groups, setGroups] = useState([]);
  const [form, setForm] = useState({ name: '', subject: '' });
  const [joinId, setJoinId] = useState('');
  const { token } = useAuth();

  const fetchGroups = () => {
    axios.get('http://localhost:5000/api/groups', { headers: { 'x-auth-token': token } })
      .then(res => setGroups(res.data)).catch(() => {});
  };

  useEffect(() => { fetchGroups(); }, []);

  const createGroup = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/groups', form, { headers: { 'x-auth-token': token } });
      toast.success('Group created!');
      setForm({ name: '', subject: '' });
      fetchGroups();
    } catch { toast.error('Failed'); }
  };

  const joinGroup = async () => {
    try {
      await axios.put(`http://localhost:5000/api/groups/join/${joinId}`, {}, { headers: { 'x-auth-token': token } });
      toast.success('Joined!');
      setJoinId('');
      fetchGroups();
    } catch (err) { toast.error(err.response?.data?.msg || 'Failed'); }
  };

  return (
    <div className="groups-container">
      <h2>👥 Study Groups</h2>
      <div className="groups-grid">
        <div className="group-form-card">
          <h3>Create Group</h3>
          <form onSubmit={createGroup}>
            <input placeholder="Group Name" value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })} required />
            <input placeholder="Subject" value={form.subject}
              onChange={e => setForm({ ...form, subject: e.target.value })} required />
            <button type="submit">Create</button>
          </form>
          <hr />
          <h3>Join Group</h3>
          <input placeholder="Enter Group ID" value={joinId}
            onChange={e => setJoinId(e.target.value)} />
          <button onClick={joinGroup}>Join</button>
        </div>
        <div className="groups-list">
          {groups.length === 0 ? <p>No groups yet.</p> :
            groups.map(g => (
              <div key={g._id} className="group-card">
                <h3>{g.name}</h3>
                <p>📖 {g.subject}</p>
                <p>👥 {g.members.length} member(s)</p>
                <p className="group-id">ID: <code>{g._id}</code></p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
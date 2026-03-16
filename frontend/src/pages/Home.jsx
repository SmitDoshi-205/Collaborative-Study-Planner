import Navbar from '../components/Navbar';
import Dashboard from '../components/Dashboard';
import ScheduleForm from '../components/ScheduleForm';
import StudyGroups from '../components/StudyGroups';
import ProgressTracker from '../components/ProgressTracker';
import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [refresh, setRefresh] = useState(false);

  const triggerRefresh = () => setRefresh(r => !r);

  return (
    <div className="home">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        {activeTab === 'dashboard' && <Dashboard refresh={refresh} />}
        {activeTab === 'schedule' && <ScheduleForm onSave={triggerRefresh} />}
        {activeTab === 'groups' && <StudyGroups />}
        {activeTab === 'progress' && <ProgressTracker refresh={refresh} />}
      </main>
    </div>
  );
}
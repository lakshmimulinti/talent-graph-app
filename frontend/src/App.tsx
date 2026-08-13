import React, { useState } from 'react';
import { Sidebar } from './component/Sidebar';
import { Dashboard } from './component/Dashboard';
import { GraphExplorer } from './component/GraphExplorer';
import { OrganizationsTable } from './component/OrganizationsTable';
import { AuditLogs } from './component/AuditLogs';
import { ActiveTab } from './types';
import './styles/App.scss';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  return (
    <div className="dashboard-container">
      <section className="sidebar-section">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      </section>
      
      <section className="dashboard-section">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'graphExplorer' && <GraphExplorer />}
        {activeTab === 'organizations' && <OrganizationsTable />}
        {activeTab === 'auditLogs' && <AuditLogs />}
      </section>
    </div>
  );
};

export default App;
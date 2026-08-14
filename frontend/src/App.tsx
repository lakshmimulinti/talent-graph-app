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
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  return (
    <div className="dashboard-container">
      {/* Sidebar with mobile drawer state */}
      <section className="sidebar-section">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
      </section>
      
    <section className="dashboard-section">
  {activeTab === 'dashboard' && (
    <Dashboard onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
  )}
  {activeTab === 'graphExplorer' && (
    <GraphExplorer onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
  )}
  {activeTab === 'organizations' && (
    <OrganizationsTable onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
  )}
  {activeTab === 'auditLogs' && (
    <AuditLogs onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
  )}
</section>
    </div>
  );
};

export default App;
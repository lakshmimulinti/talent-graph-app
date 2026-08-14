import React, { useState } from 'react';
import { Header } from './Header';
import { StatsGrid } from './StatsGrid';
import { GraphViewer } from './GraphViewer';
import { RecentActivity } from './RecentActivity';
import { JobRecommendations } from './JobRecommendations';
import { DashboardJobsList } from './DashboardJobsList';

interface DashboardProps {
  onToggleSidebar?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onToggleSidebar }) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <main className="main-content">
      {/* Passing onToggleSidebar to Header */}
      <Header 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        onToggleSidebar={onToggleSidebar}
      />

      <div className="content-body">
        <div className="middle-pane">
          <div className="welcome-sec">
            <h1>Welcome back, Lakshmi! 👋</h1>
            <p>Explore job connections and unlock new opportunities through graph relationships.</p>
          </div>

          <StatsGrid />

          <div className="graph-card">
            <div className="graph-header">
              <h3>Job Graph Network</h3>
              <div className="legends">
                <span className="dot-user">● User</span>
                <span className="dot-job">● Job</span>
                <span className="dot-skill">● Skill</span>
                <span className="dot-company">● Company</span>
              </div>
            </div>
            <div className="graph-view-wrapper">
              <GraphViewer searchTerm={searchTerm} />
            </div>
          </div>

          <DashboardJobsList searchTerm={searchTerm} />

          <RecentActivity />
        </div>

        {/* Dynamic Filtering Panel */}
        <JobRecommendations searchTerm={searchTerm} />
      </div>
    </main>
  );
};
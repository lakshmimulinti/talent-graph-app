import React from 'react';

export const RecentActivity: React.FC = () => {
  return (
    <div className="activity-sec">
      <h3>Recent Activity</h3>
      <div className="activity-grid">
        <div className="act-card">
          <div className="act-title">Applied to Full Stack Dev</div>
          <div className="act-time">TechCorp Inc. • 2 hours ago</div>
        </div>
        <div className="act-card">
          <div className="act-title">Added new skill: TypeScript</div>
          <div className="act-time">Skill Profile • 1 day ago</div>
        </div>
        <div className="act-card">
          <div className="act-title">Connected with 5 professionals</div>
          <div className="act-time">Network • 2 days ago</div>
        </div>
      </div>
    </div>
  );
};
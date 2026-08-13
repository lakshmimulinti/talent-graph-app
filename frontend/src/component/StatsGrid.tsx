import React from 'react';

export const StatsGrid: React.FC = () => {
  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="title">Total Jobs</div>
        <div className="value">1,245</div>
        <div className="change">+12.5% this week</div>
      </div>
      <div className="stat-card">
        <div className="title">Companies</div>
        <div className="value">324</div>
        <div className="change">+8.7% this week</div>
      </div>
      <div className="stat-card">
        <div className="title">Skills</div>
        <div className="value">186</div>
        <div className="change">+15.3% this week</div>
      </div>
      <div className="stat-card">
        <div className="title">Connections</div>
        <div className="value">2,847</div>
        <div className="change">+21.1% this week</div>
      </div>
    </div>
  );
};
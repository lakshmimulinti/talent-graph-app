import React from 'react';
import { ActiveTab } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  isOpen = false, 
  onClose 
}) => {
  const handleItemClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (onClose) onClose(); // Auto-close sidebar on mobile after clicking item
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          className="sidebar-backdrop" 
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div>
          <div className="brand">
            <span className="logo">⬡</span>
            <div>
              <h2>JobGraph AI</h2>
              <p className="status-badge">● CONTEXT ENGINE: LIVE</p>
            </div>
            {/* Mobile Close Button */}
            <button 
              className="mobile-close-btn" 
              onClick={onClose}
              type="button"
            >
              ✕
            </button>
          </div>

          <div className="section-title">OVERVIEW</div>
          <nav className="menu">
            <div
              className={`menu-item ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => handleItemClick('dashboard')}
            >
              📊 Dashboard
            </div>
            <div
              className={`menu-item ${activeTab === 'graphExplorer' ? 'active' : ''}`}
              onClick={() => handleItemClick('graphExplorer')}
            >
              🕸️ Graph Explorer
            </div>
          </nav>

          <div className="section-title" style={{ marginTop: '1.2rem' }}>DATABASE</div>
          <nav className="menu">
            <div
              className={`menu-item ${activeTab === 'organizations' ? 'active' : ''}`}
              onClick={() => handleItemClick('organizations')}
            >
              🏢 Organizations
            </div>
          </nav>

          <div className="section-title" style={{ marginTop: '1.2rem' }}>GOVERNANCE</div>
          <nav className="menu">
            <div
              className={`menu-item ${activeTab === 'auditLogs' ? 'active' : ''}`}
              onClick={() => handleItemClick('auditLogs')}
            >
              🛡️ Security Audit Logs
            </div>
          </nav>
        </div>

        <div>
          <div className="db-status-card">
            <div className="status">● Connected</div>
            <div className="info-row"><span>Nodes:</span> <strong>12,458</strong></div>
            <div className="info-row"><span>Database:</span> <strong>CognoDB Cloud</strong></div>
          </div>

          <div className="user-profile">
            <div className="avatar">ML</div>
            <div className="details">
              <div className="name">Mulinti Lakshmi</div>
              <div className="role">Candidate</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
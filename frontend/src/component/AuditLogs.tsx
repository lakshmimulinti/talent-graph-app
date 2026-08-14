import React from 'react';

interface AuditLogsProps {
  onToggleSidebar?: () => void;
}

export const AuditLogs: React.FC<AuditLogsProps> = ({ onToggleSidebar }) => {
  return (
    <div className="audit-page">
      <div className="page-header">
        <div className="header-left-title">
          {/* ☰ Mobile Hamburger Button */}
          <button 
            className="hamburger-btn-dark" 
            onClick={onToggleSidebar}
            type="button"
            aria-label="Toggle Menu"
          >
            ☰
          </button>
          <div>
            <h2>🛡️ Security Audit Logs</h2>
            <p className="sub-text">Immutable ledger of ReBAC context retrieval and CognoDB graph query execution decisions.</p>
          </div>
        </div>
      </div>

      <div className="log-list">
        <div className="log-item">
          <span className="badge denied">DENIED</span>
          <div className="log-details">
            <div className="log-title">User invalid-user requested CONTEXT_RETRIEVAL on DataAsset (ALL)</div>
            <div className="log-sub">No valid 2-hop traversal path exists between user and requested assets.</div>
          </div>
          <div className="time">08/12/2026, 18:33:10</div>
        </div>

        <div className="log-item">
          <span className="badge granted">GRANTED</span>
          <div className="log-details">
            <div className="log-title">User u1 requested CONTEXT_RETRIEVAL on Node (TypeScript)</div>
            <div className="log-sub">ReBAC graph traversal verified 2-hop path through User u2.</div>
          </div>
          <div className="time">08/12/2026, 18:33:04</div>
        </div>
      </div>
    </div>
  );
};
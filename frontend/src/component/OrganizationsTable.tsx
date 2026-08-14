import React from 'react';

interface OrganizationsTableProps {
  onToggleSidebar?: () => void;
}

export const OrganizationsTable: React.FC<OrganizationsTableProps> = ({ onToggleSidebar }) => {
  const orgs = [
    { name: 'TechCorp Inc.', type: 'Corporation', location: 'United States', jobs: 5, connections: 12 },
    { name: 'CodeSolutions', type: 'Corporation', location: 'San Francisco, CA', jobs: 13, connections: 8 },
    { name: 'InnovateSoft', type: 'Corporation', location: 'Austin, TX', jobs: 7, connections: 15 },
    { name: 'CloudTech', type: 'Corporation', location: 'Redmond, WA', jobs: 4, connections: 9 },
  ];

  return (
    <div className="table-page">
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
            <h2>🏢 Organizations</h2>
            <p className="sub-text">Registered companies and active graph network partnerships</p>
          </div>
        </div>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>ORGANIZATION</th>
              <th>TYPE</th>
              <th>LOCATION</th>
              <th>OPEN JOBS</th>
              <th>GRAPH CONNECTIONS</th>
            </tr>
          </thead>
          <tbody>
            {orgs.map((org, index) => (
              <tr key={index}>
                <td className="org-name"><strong>{org.name}</strong></td>
                <td><span className="badge">{org.type}</span></td>
                <td>{org.location}</td>
                <td className="num-val">{org.jobs}</td>
                <td className="num-val highlight">{org.connections}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
import React from 'react';

export const OrganizationsTable: React.FC = () => {
  const orgs = [
    { name: 'TechCorp Inc.', type: 'Corporation', location: 'United States', jobs: 5, connections: 12 },
    { name: 'CodeSolutions', type: 'Corporation', location: 'San Francisco, CA', jobs: 13, connections: 8 },
    { name: 'InnovateSoft', type: 'Corporation', location: 'Austin, TX', jobs: 7, connections: 15 },
    { name: 'CloudTech', type: 'Corporation', location: 'Redmond, WA', jobs: 4, connections: 9 },
  ];

  return (
    <div className="table-page">
      <h2>Organizations</h2>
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
                <td><strong>{org.name}</strong></td>
                <td><span className="badge">{org.type}</span></td>
                <td>{org.location}</td>
                <td>{org.jobs}</td>
                <td>{org.connections}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
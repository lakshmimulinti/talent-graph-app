import React from 'react';

interface JobRecommendationsProps {
  searchTerm?: string;
}

export const JobRecommendations: React.FC<JobRecommendationsProps> = ({ searchTerm = '' }) => {
  const query = searchTerm.trim().toLowerCase();

  const allJobs = [
    {
      id: '1',
      title: 'Software Engineer',
      company: 'TechCorp Inc.',
      match: '95% Match',
      skills: ['React', 'Node.js', 'TypeScript'],
    },
    {
      id: '2',
      title: 'Full Stack Developer',
      company: 'CodeSolutions',
      match: '92% Match',
      skills: ['JavaScript', 'Express.js', 'MongoDB'],
    },
    {
      id: '3',
      title: 'Backend Developer',
      company: 'InnovateSoft',
      match: '88% Match',
      skills: ['Python', 'Django', 'PostgreSQL'],
    },
    {
      id: '4',
      title: 'DevOps Engineer',
      company: 'CloudTech',
      match: '85% Match',
      skills: ['AWS', 'Docker', 'Kubernetes'],
    },
  ];

  // Dynamic Filtering based on search query
  const filteredJobs = query
    ? allJobs.filter(
        (job) =>
          job.title.toLowerCase().includes(query) ||
          job.company.toLowerCase().includes(query) ||
          job.skills.some((skill) => skill.toLowerCase().includes(query))
      )
    : allJobs;

  return (
    <div className="right-pane">
      <div className="recom-card">
        <h3>
          Recommended for You{' '}
          <small style={{ color: '#2563eb', cursor: 'pointer', fontSize: '0.75rem' }}>
            View all
          </small>
        </h3>

        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => {
            const isHighlighted =
              query &&
              (job.title.toLowerCase().includes(query) ||
                job.skills.some((s) => s.toLowerCase().includes(query)));

            return (
              <div
                key={job.id}
                className="recom-item"
                style={{
                  borderColor: isHighlighted ? '#2563eb' : '#e2e8f0',
                  boxShadow: isHighlighted ? '0 0 8px rgba(37, 99, 235, 0.2)' : 'none',
                }}
              >
                <div className="top">
                  {job.title} <span className="match">{job.match}</span>
                </div>
                <div className="comp">{job.company}</div>
                <div className="tags">
                  {job.skills.map((skill, idx) => {
                    const matchSkill = query && skill.toLowerCase().includes(query);
                    return (
                      <span
                        key={idx}
                        style={{
                          background: matchSkill ? '#2563eb' : '#f1f5f9',
                          color: matchSkill ? '#ffffff' : '#334155',
                          fontWeight: matchSkill ? 'bold' : 'normal',
                        }}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })
        ) : (
          <p style={{ fontSize: '0.8rem', color: '#64748b' }}>No matching recommendations found.</p>
        )}
      </div>

      <div className="skills-card">
        <h3>
          Popular Skills{' '}
          <small style={{ color: '#2563eb', cursor: 'pointer', fontSize: '0.75rem' }}>
            View all
          </small>
        </h3>

        {[
          { name: 'JavaScript', count: '1,234', pct: '85%' },
          { name: 'React', count: '1,089', pct: '75%' },
          { name: 'Node.js', count: '987', pct: '65%' },
          { name: 'Python', count: '876', pct: '55%' },
          { name: 'TypeScript', count: '765', pct: '48%' },
        ].map((skill, index) => {
          const isSkillMatch = query && skill.name.toLowerCase().includes(query);
          return (
            <div key={index} className="skill-bar-item">
              <div className="skill-info">
                <span style={{ fontWeight: isSkillMatch ? 'bold' : 'normal', color: isSkillMatch ? '#2563eb' : '#1e293b' }}>
                  {skill.name}
                </span>
                <span>{skill.count}</span>
              </div>
              <div className="progress-bg">
                <div
                  className="progress-fill"
                  style={{
                    width: skill.pct,
                    backgroundColor: isSkillMatch ? '#2563eb' : '#94a3b8',
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
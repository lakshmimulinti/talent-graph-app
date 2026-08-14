import React from 'react';

interface DashboardJobsListProps {
  searchTerm: string;
}

export const DashboardJobsList: React.FC<DashboardJobsListProps> = ({ searchTerm }) => {
  const query = searchTerm.trim().toLowerCase();

  const jobsData = [
    {
      id: 'j1',
      title: 'Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'Remote',
      skills: ['React', 'JavaScript', 'HTML', 'CSS', 'TypeScript'],
      status: 'Applied',
    },
    {
      id: 'j2',
      title: 'Full Stack Dev',
      company: 'CodeSolutions',
      location: 'San Francisco, CA',
      skills: ['React', 'JavaScript', 'Node.js', 'Express.js'],
      status: 'Applied',
    },
    {
      id: 'j3',
      title: 'Backend Developer',
      company: 'InnovateSoft',
      location: 'Austin, TX',
      skills: ['Python', 'Django', 'PostgreSQL'],
      status: 'Applied',
    },
    {
      id: 'j4',
      title: 'DevOps Engineer',
      company: 'CloudTech',
      location: 'New York, NY',
      skills: ['AWS', 'Docker', 'Kubernetes'],
      status: 'Saved',
    },
  ];

  return (
    <div className="jobs-list-card">
      <div className="card-header">
        <h3>
          Jobs Related to Graph Network{' '}
          {query && <span className="search-tag">Filtering by: "{searchTerm}"</span>}
        </h3>
      </div>

      <div className="jobs-grid">
        {jobsData.map((job) => {
          const isMatched =
            query &&
            (job.title.toLowerCase().includes(query) ||
              job.company.toLowerCase().includes(query) ||
              job.skills.some((s) => s.toLowerCase().includes(query)));

          return (
            <div
              key={job.id}
              className={`job-card-item ${isMatched ? 'highlighted' : ''}`}
            >
              <div className="job-top">
                <h4>{job.title}</h4>
                <span className={`status-badge ${job.status.toLowerCase()}`}>
                  {job.status}
                </span>
              </div>
              <p className="company-info">{job.company} • {job.location}</p>

              <div className="skills-list">
                {job.skills.map((skill, idx) => {
                  const matchSkill = query && skill.toLowerCase().includes(query);
                  return (
                    <span
                      key={idx}
                      className={`skill-tag ${matchSkill ? 'active' : ''}`}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
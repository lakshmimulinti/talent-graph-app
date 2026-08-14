import React, { useState } from 'react';

interface HeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onToggleSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ searchTerm, setSearchTerm, onToggleSidebar }) => {
  const [isOpen, setIsOpen] = useState(false);

  const searchItems = [
    { name: 'React', type: 'Skill', category: 'Skill Node' },
    { name: 'Frontend Developer', type: 'Job', category: 'Requires React' },
    { name: 'Full Stack Dev', type: 'Job', category: 'Requires React' },
    { name: 'TechCorp Inc.', type: 'Company', category: 'Uses React' },
    { name: 'TypeScript', type: 'Skill', category: 'Skill Node' },
    { name: 'Node.js', type: 'Skill', category: 'Skill Node' },
  ];

  const filteredResults = searchTerm.trim() === ''
    ? []
    : searchItems.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

  return (
    <header className="top-header">
      <div className="header-left">
        {/* ☰ Mobile Hamburger Button */}
        <button 
          className="hamburger-btn" 
          onClick={onToggleSidebar} 
          aria-label="Open Navigation"
          type="button"
        >
          ☰
        </button>

        <div className="search-container">
          <div className="search-bar">
            <input
              type="text"
              placeholder="🔍 Search jobs, skills, companies..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
            />
          </div>

          {isOpen && filteredResults.length > 0 && (
            <div className="search-dropdown">
              {filteredResults.map((item, idx) => (
                <div
                  key={idx}
                  className="search-item"
                  onClick={() => {
                    setSearchTerm(item.name);
                    setIsOpen(false);
                  }}
                >
                  <span className={`type-badge ${item.type.toLowerCase()}`}>{item.type}</span>
                  <div className="item-text">
                    <strong>{item.name}</strong>
                    <small>{item.category}</small>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="header-actions">🔔 &nbsp; ⚙️</div>
    </header>
  );
};
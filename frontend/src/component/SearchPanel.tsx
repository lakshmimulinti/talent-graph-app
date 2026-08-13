import React, { useState } from 'react';
import { searchReferrals } from '../services/api';
import { SearchResult } from '../types';

export const SearchPanel: React.FC = () => {
  const [userId, setUserId] = useState('u1');
  const [skill, setSkill] = useState('TypeScript');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (userId && skill) {
      setLoading(true);
      try {
        const res = await searchReferrals(userId, skill);
        setResults(res);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="search-panel">
      <h3>Multi-Hop Traversal Search</h3>
      
      <div className="input-group">
        <label>Current User ID</label>
        <input 
          type="text" 
          value={userId} 
          onChange={(e) => setUserId(e.target.value)} 
          placeholder="e.g. u1"
        />
      </div>

      <div className="input-group">
        <label>Target Skill</label>
        <input 
          type="text" 
          value={skill} 
          onChange={(e) => setSkill(e.target.value)} 
          placeholder="e.g. TypeScript"
        />
      </div>

      <button onClick={handleSearch} disabled={loading}>
        {loading ? 'Searching...' : 'Find Candidate Connections'}
      </button>

      <div className="results-list">
        {results.length > 0 ? (
          results.map((r, i) => (
            <div key={i} className="result-card">
              <div className="name">{r.candidate.name}</div>
              <div className="role">{r.candidate.role}</div>
            </div>
          ))
        ) : (
          <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            No 2-hop referral connections found for this skill yet.
          </p>
        )}
      </div>
    </div>
  );
};
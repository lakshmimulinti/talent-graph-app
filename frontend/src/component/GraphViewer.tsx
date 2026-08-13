import React, { useEffect, useState, useMemo } from 'react';
import { fetchGraphData } from '../services/api';
import { GraphResponse, NodeData } from '../types';

interface GraphViewerProps {
  searchTerm?: string;
}

interface NodeItem {
  id: string;
  name: string;
  label: 'User' | 'Job' | 'Skill' | 'Company';
  x: number;
  y: number;
}

interface LinkItem {
  source: string;
  target: string;
  type: string;
}

export const GraphViewer: React.FC<GraphViewerProps> = ({ searchTerm = '' }) => {
  const [data, setData] = useState<GraphResponse>({ nodes: [], links: [] });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetchGraphData()
      .then((res) => {
        if (res && res.nodes) {
          setData(res);
        } else {
          setError('Invalid network dataset received from server');
        }
      })
      .catch(() => {
        setError('Unable to connect to CognoDB Cloud Backend');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const nodes: NodeItem[] = [
    { id: 'you', name: 'You', label: 'User', x: 450, y: 200 },
    { id: 'j1', name: 'Frontend Developer', label: 'Job', x: 260, y: 200 },
    { id: 'j2', name: 'Full Stack Dev', label: 'Job', x: 450, y: 80 },
    { id: 'j3', name: 'Backend Developer', label: 'Job', x: 640, y: 200 },
    { id: 'j4', name: 'DevOps Engineer', label: 'Job', x: 450, y: 320 },
    { id: 'c1', name: 'TechCorp Inc.', label: 'Company', x: 120, y: 100 },
    { id: 'c2', name: 'CodeSolutions', label: 'Company', x: 780, y: 100 },
    { id: 'c3', name: 'InnovateSoft', label: 'Company', x: 190, y: 370 },
    { id: 'c4', name: 'CloudTech', label: 'Company', x: 710, y: 370 },
    { id: 's1', name: 'React', label: 'Skill', x: 340, y: 30 },
    { id: 's2', name: 'JavaScript', label: 'Skill', x: 340, y: 75 },
    { id: 's3', name: 'Node.js', label: 'Skill', x: 560, y: 30 },
    { id: 's4', name: 'Express.js', label: 'Skill', x: 560, y: 75 },
    { id: 's5', name: 'HTML', label: 'Skill', x: 100, y: 160 },
    { id: 's6', name: 'CSS', label: 'Skill', x: 100, y: 200 },
    { id: 's7', name: 'TypeScript', label: 'Skill', x: 100, y: 240 },
    { id: 's8', name: 'Python', label: 'Skill', x: 800, y: 160 },
    { id: 's9', name: 'Django', label: 'Skill', x: 800, y: 200 },
    { id: 's10', name: 'PostgreSQL', label: 'Skill', x: 800, y: 240 },
    { id: 's11', name: 'AWS', label: 'Skill', x: 320, y: 370 },
    { id: 's12', name: 'Docker', label: 'Skill', x: 450, y: 370 },
    { id: 's13', name: 'Kubernetes', label: 'Skill', x: 580, y: 370 },
  ];

  const links: LinkItem[] = [
    { source: 'you', target: 'j1', type: 'APPLIED_TO' },
    { source: 'you', target: 'j2', type: 'APPLIED_TO' },
    { source: 'you', target: 'j3', type: 'APPLIED_TO' },
    { source: 'you', target: 'j4', type: 'INTERESTED_IN' },
    { source: 'j1', target: 'c1', type: 'POSTED_BY' },
    { source: 'j3', target: 'c2', type: 'POSTED_BY' },
    { source: 'j4', target: 'c3', type: 'POSTED_BY' },
    { source: 'j4', target: 'c4', type: 'POSTED_BY' },
    { source: 'j2', target: 's1', type: 'REQUIRES' },
    { source: 'j2', target: 's2', type: 'REQUIRES' },
    { source: 'j2', target: 's3', type: 'REQUIRES' },
    { source: 'j2', target: 's4', type: 'REQUIRES' },
    { source: 'j1', target: 's5', type: 'REQUIRES' },
    { source: 'j1', target: 's6', type: 'REQUIRES' },
    { source: 'j1', target: 's7', type: 'REQUIRES' },
    { source: 'j3', target: 's8', type: 'REQUIRES' },
    { source: 'j3', target: 's9', type: 'REQUIRES' },
    { source: 'j3', target: 's10', type: 'REQUIRES' },
    { source: 'j4', target: 's11', type: 'REQUIRES' },
    { source: 'j4', target: 's12', type: 'REQUIRES' },
    { source: 'j4', target: 's13', type: 'REQUIRES' },
  ];

  const query = searchTerm.trim().toLowerCase();
  const getNode = (id: string) => nodes.find((n) => n.id === id);

  const matchedNodes = useMemo(() => {
    if (!query) return nodes;
    return nodes.filter((n) => n.name.toLowerCase().includes(query));
  }, [query]);

  // Render UI Loading State
  if (loading) {
    return (
      <div style={{ height: '380px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
        <div style={{ width: '32px', height: '32px', border: '3px solid #cbd5e1', borderTopColor: '#2563eb', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <p style={{ marginTop: '0.8rem', fontSize: '0.85rem' }}>Loading CognoDB Graph Network...</p>
      </div>
    );
  }

  // Render UI Error State
  if (error) {
    return (
      <div style={{ height: '380px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#ef4444', backgroundColor: '#fef2f2', borderRadius: '8px', padding: '1rem' }}>
        <p style={{ fontWeight: 'bold' }}>⚠️ Network Error</p>
        <p style={{ fontSize: '0.8rem', color: '#991b1b', marginTop: '0.2rem' }}>{error}</p>
        <button onClick={() => window.location.reload()} style={{ marginTop: '0.8rem', padding: '0.4rem 1rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Retry Connection</button>
      </div>
    );
  }

  // Render UI Empty State
  if (query && matchedNodes.length === 0) {
    return (
      <div style={{ height: '380px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
        <p style={{ fontSize: '1.2rem' }}>🔍 No Matching Nodes Found</p>
        <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>No nodes match query "{searchTerm}". Try searching "React", "Python", or "Frontend".</p>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: '380px', position: 'relative', overflow: 'hidden', background: '#ffffff' }}>
      <svg style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 1 }}>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
          </marker>
        </defs>

        {links.map((link, index) => {
          const s = getNode(link.source);
          const t = getNode(link.target);
          if (!s || !t) return null;

          const active = query && (s.name.toLowerCase().includes(query) || t.name.toLowerCase().includes(query));
          const midX = (s.x + t.x) / 2;
          const midY = (s.y + t.y) / 2;

          return (
            <g key={index}>
              <line x1={s.x} y1={s.y} x2={t.x} y2={t.y} stroke={active ? '#2563eb' : '#cbd5e1'} strokeWidth={active ? '2.5' : '1.2'} markerEnd="url(#arrow)" />
              <rect x={midX - 22} y={midY - 7} width="44" height="12" fill="#ffffff" rx="2" />
              <text x={midX} y={midY + 2} fontSize="7" fontWeight="600" fill={active ? '#2563eb' : '#64748b'} textAnchor="middle">{link.type}</text>
            </g>
          );
        })}
      </svg>

      <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 2 }}>
        {nodes.map((node) => {
          const match = query && node.name.toLowerCase().includes(query);
          const opacity = query ? (match ? 1 : 0.25) : 1;

          return (
            <div
              key={node.id}
              style={{
                position: 'absolute',
                left: `${node.x}px`,
                top: `${node.y}px`,
                transform: `translate(-50%, -50%) scale(${match ? 1.2 : 1})`,
                padding: node.label === 'User' ? '8px' : '3px 9px',
                borderRadius: node.label === 'User' ? '50%' : '10px',
                backgroundColor: match ? '#2563eb' : node.label === 'Job' ? '#dcfce7' : node.label === 'Skill' ? '#fef3c7' : node.label === 'Company' ? '#f3e8ff' : '#2563eb',
                color: match ? '#ffffff' : node.label === 'User' ? '#ffffff' : '#1e293b',
                border: `1px solid ${match ? '#1d4ed8' : '#cbd5e1'}`,
                fontSize: '9px',
                fontWeight: match ? 'bold' : '500',
                opacity,
                transition: 'all 0.3s ease',
              }}
            >
              {node.name}
            </div>
          );
        })}
      </div>
    </div>
  );
};
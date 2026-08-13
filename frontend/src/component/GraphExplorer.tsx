import React, { useEffect, useState, useRef } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { fetchGraphData } from '../services/api';
import { GraphResponse } from '../types';

export const GraphExplorer: React.FC = () => {
  const [data, setData] = useState<GraphResponse>({ nodes: [], links: [] });
  const [filter, setFilter] = useState<string>('ALL');
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const fgRef = useRef<any>(null);

  useEffect(() => {
    fetchGraphData()
      .then((res) => {
        if (!res || !res.nodes) return;
        const nodes = res.nodes.map((n: any) => ({
          ...n,
          id: String(n.id || n.name),
          name: n.name || n.id,
          label: n.label || 'User',
        }));

        const nodeIds = new Set(nodes.map((n) => n.id));
        const links = (res.links || [])
          .map((l: any) => ({
            ...l,
            source: String(typeof l.source === 'object' ? l.source.id : l.source),
            target: String(typeof l.target === 'object' ? l.target.id : l.target),
          }))
          .filter((l) => nodeIds.has(l.source) && nodeIds.has(l.target));

        setData({ nodes, links });

        setTimeout(() => {
          if (fgRef.current) fgRef.current.zoomToFit(400, 40);
        }, 300);
      })
      .catch(console.error);
  }, []);

  const filteredNodes = data.nodes.filter((n) => filter === 'ALL' || n.label.toUpperCase() === filter);
  const filteredNodeIds = new Set(filteredNodes.map((n) => n.id));
  const filteredLinks = data.links.filter((l) => filteredNodeIds.has(l.source) && filteredNodeIds.has(l.target));

  const handleReset = () => {
    setFilter('ALL');
    setSelectedNode(null);
    if (fgRef.current) fgRef.current.zoomToFit(400, 40);
  };

  const getNodeColor = (node: any) => {
    if (selectedNode && selectedNode.id === node.id) return '#ef4444'; // Highlight selected node red
    switch (node.label) {
      case 'User': return '#2563eb';
      case 'Job': return '#10b981';
      case 'Skill': return '#f59e0b';
      case 'Company': return '#8b5cf6';
      default: return '#3b82f6';
    }
  };

  return (
    <div className="graph-explorer-page">
      <div className="explorer-header">
        <div className="filter-tabs">
          <button className={filter === 'ALL' ? 'active' : ''} onClick={() => setFilter('ALL')}>All Types</button>
          <button className={filter === 'USER' ? 'active' : ''} onClick={() => setFilter('USER')}>Users / Contributors</button>
          <button className={filter === 'JOB' ? 'active' : ''} onClick={() => setFilter('JOB')}>Jobs / Projects</button>
          <button className={filter === 'COMPANY' ? 'active' : ''} onClick={() => setFilter('COMPANY')}>Organizations</button>
        </div>
        <button className="reset-btn" onClick={handleReset}>Reset View</button>
      </div>

      <div className="canvas-wrapper">
        <ForceGraph2D
          ref={fgRef}
          graphData={{ nodes: filteredNodes, links: filteredLinks }}
          nodeId="id"
          nodeLabel={(node: any) => `${node.name} (${node.label})`}
          nodeColor={getNodeColor}
          linkWidth={1.5}
          linkColor={() => '#475569'}
          linkDirectionalParticles={2}
          backgroundColor="#020617"
          onNodeClick={(node: any) => setSelectedNode(node)}
          nodeCanvasObject={(node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
            const isSelected = selectedNode?.id === node.id;
            const size = isSelected ? 9 : 6;
            ctx.beginPath();
            ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
            ctx.fillStyle = getNodeColor(node);
            ctx.fill();

            const fontSize = Math.max(12 / globalScale, 3.5);
            ctx.font = `${fontSize}px Sans-Serif`;
            ctx.textAlign = 'center';
            ctx.fillStyle = '#f8fafc';
            ctx.fillText(node.name || node.id, node.x, node.y + 12);
          }}
        />

        {selectedNode && (
          <div className="node-detail-popover">
            <h4>{selectedNode.name}</h4>
            <p><strong>Type:</strong> {selectedNode.label}</p>
            <p><strong>ID:</strong> {selectedNode.id}</p>
            <button onClick={() => setSelectedNode(null)}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
};
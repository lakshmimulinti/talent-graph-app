import React, { useEffect, useState, useRef } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { fetchGraphData } from '../services/api';
import { GraphResponse } from '../types';

interface GraphExplorerProps {
  onToggleSidebar?: () => void;
}

export const GraphExplorer: React.FC<GraphExplorerProps> = ({ onToggleSidebar }) => {
  const [data, setData] = useState<GraphResponse>({ nodes: [], links: [] });
  const [filter, setFilter] = useState<string>('ALL');
  const [selectedNode, setSelectedNode] = useState<any>(null);
  
  // Canvas dimensions state & container reference
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<any>(null);

  // Resize canvas dynamically according to container width & height
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Fetch Graph Data from Neo4j / CognoDB API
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
          if (fgRef.current) fgRef.current.zoomToFit(400, 50);
        }, 400);
      })
      .catch(console.error);
  }, []);

  const filteredNodes = data.nodes.filter(
    (n) => filter === 'ALL' || n.label.toUpperCase() === filter
  );
  const filteredNodeIds = new Set(filteredNodes.map((n) => n.id));
  const filteredLinks = data.links.filter(
    (l) => filteredNodeIds.has(l.source) && filteredNodeIds.has(l.target)
  );

  const handleReset = () => {
    setFilter('ALL');
    setSelectedNode(null);
    if (fgRef.current) fgRef.current.zoomToFit(400, 50);
  };

  const getNodeColor = (node: any) => {
    if (selectedNode && selectedNode.id === node.id) return '#ef4444'; // Highlight selected node in Red
    switch (node.label) {
      case 'User': return '#3b82f6';    // Blue
      case 'Job': return '#10b981';     // Green
      case 'Skill': return '#f59e0b';   // Orange
      case 'Company': return '#a855f7'; // Purple
      default: return '#3b82f6';
    }
  };

  return (
    <div className="graph-explorer-page">
      <div className="explorer-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {/* ☰ Mobile Hamburger Menu Button */}
          <button
            className="hamburger-btn-dark"
            onClick={onToggleSidebar}
            type="button"
            aria-label="Toggle Sidebar"
          >
            ☰
          </button>

          <div className="filter-tabs">
            <button
              className={filter === 'ALL' ? 'active' : ''}
              onClick={() => setFilter('ALL')}
              type="button"
            >
              All Types
            </button>
            <button
              className={filter === 'USER' ? 'active' : ''}
              onClick={() => setFilter('USER')}
              type="button"
            >
              Users / Contributors
            </button>
            <button
              className={filter === 'JOB' ? 'active' : ''}
              onClick={() => setFilter('JOB')}
              type="button"
            >
              Jobs / Projects
            </button>
            <button
              className={filter === 'COMPANY' ? 'active' : ''}
              onClick={() => setFilter('COMPANY')}
              type="button"
            >
              Organizations
            </button>
          </div>
        </div>

        <button className="reset-btn" onClick={handleReset} type="button">
          🔄 Reset View
        </button>
      </div>

      <div className="canvas-wrapper" ref={containerRef}>
        <ForceGraph2D
          ref={fgRef}
          width={dimensions.width}
          height={dimensions.height}
          graphData={{ nodes: filteredNodes, links: filteredLinks }}
          nodeId="id"
          nodeLabel={(node: any) => `${node.name} (${node.label})`}
          nodeColor={getNodeColor}
          linkWidth={1.5}
          linkColor={() => '#334155'}
          linkDirectionalParticles={2}
          linkDirectionalParticleSpeed={0.006}
          backgroundColor="#020617"
          onNodeClick={(node: any) => setSelectedNode(node)}
          nodeCanvasObject={(node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
            const isSelected = selectedNode?.id === node.id;
            const size = isSelected ? 8 : 5.5;

            // Draw Node Circle
            ctx.beginPath();
            ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
            ctx.fillStyle = getNodeColor(node);
            ctx.fill();

            // Highlight Ring for Selected Node
            if (isSelected) {
              ctx.lineWidth = 2.5;
              ctx.strokeStyle = '#ffffff';
              ctx.stroke();
            }

            // Draw Text Label Under Node
            const fontSize = Math.max(11 / globalScale, 3.5);
            ctx.font = `600 ${fontSize}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillStyle = '#f1f5f9';
            ctx.fillText(node.name || node.id, node.x, node.y + size + fontSize + 2);
          }}
        />

        {/* Selected Node Details Floating Popover */}
        {selectedNode && (
          <div className="node-detail-popover">
            <div className="popover-header">
              <h4>{selectedNode.name}</h4>
              <span className={`badge ${selectedNode.label?.toLowerCase()}`}>
                {selectedNode.label}
              </span>
            </div>
            <p><strong>ID:</strong> {selectedNode.id}</p>
            <button onClick={() => setSelectedNode(null)} type="button">
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
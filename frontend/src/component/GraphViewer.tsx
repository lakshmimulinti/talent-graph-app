import React, { useEffect, useState, useRef } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { fetchGraphData } from '../services/api';
import { GraphResponse } from '../types';

interface GraphViewerProps {
  searchTerm?: string;
}

export const GraphViewer: React.FC<GraphViewerProps> = ({ searchTerm = '' }) => {
  const [data, setData] = useState<GraphResponse>({ nodes: [], links: [] });
  const [dimensions, setDimensions] = useState({ width: 600, height: 380 });
  const containerRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<any>(null);

  // Responsive dimension handler
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth || 340,
          height: Math.min(Math.max(window.innerHeight * 0.45, 340), 420),
        });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Fetch graph data and apply forces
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
            relationship: l.relationship || l.type || '',
          }))
          .filter((l) => nodeIds.has(l.source) && nodeIds.has(l.target));

        setData({ nodes, links });

        setTimeout(() => {
          if (fgRef.current) {
            fgRef.current.d3Force('charge')?.strength(-220);
            fgRef.current.d3Force('link')?.distance(75);
            fgRef.current.zoomToFit(400, 35);
          }
        }, 500);
      })
      .catch(console.error);
  }, []);

  // Re-fit view on search filter update
  useEffect(() => {
    if (fgRef.current) {
      setTimeout(() => {
        fgRef.current.zoomToFit(400, 35);
      }, 300);
    }
  }, [searchTerm]);

  // Color schemes for Pill Badges (Background, Border, Text)
  const getNodeStyles = (node: any, isMatched: boolean) => {
    if (isMatched) {
      return {
        bg: '#fee2e2',
        border: '#ef4444',
        text: '#991b1b',
      };
    }

    switch (node.label) {
      case 'User':
        return { bg: '#2563eb', border: '#1d4ed8', text: '#ffffff' }; // Solid Blue
      case 'Job':
        return { bg: '#dcfce7', border: '#86efac', text: '#166534' }; // Soft Green Pill
      case 'Skill':
        return { bg: '#fef3c7', border: '#fde047', text: '#854d0e' }; // Soft Yellow Pill
      case 'Company':
        return { bg: '#f3e8ff', border: '#d8b4fe', text: '#6b21a8' }; // Soft Purple Pill
      default:
        return { bg: '#f1f5f9', border: '#cbd5e1', text: '#334155' };
    }
  };

  // Helper function to draw rounded pill rectangle
  const drawRoundedRect = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
  ) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <ForceGraph2D
        ref={fgRef}
        width={dimensions.width}
        height={dimensions.height}
        graphData={data}
        nodeId="id"
        nodeLabel={(node: any) => `${node.name} (${node.label})`}
        linkWidth={1.2}
        linkColor={() => '#cbd5e1'}
        linkDirectionalArrowLength={3.5}
        linkDirectionalArrowRelPos={1}
        linkDirectionalArrowColor={() => '#94a3b8'}
        backgroundColor="#ffffff"
        cooldownTicks={100}
        onEngineStop={() => {
          if (fgRef.current) fgRef.current.zoomToFit(400, 35);
        }}
        // Draw Relationship Text Label on Edges
        linkCanvasObjectMode={() => 'after'}
        linkCanvasObject={(link: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
          if (globalScale < 1.2 || !link.relationship) return;

          const start = link.source;
          const end = link.target;
          if (typeof start !== 'object' || typeof end !== 'object') return;

          const textPos = {
            x: start.x + (end.x - start.x) / 2,
            y: start.y + (end.y - start.y) / 2,
          };

          const fontSize = Math.max(7 / globalScale, 2.8);
          ctx.font = `500 ${fontSize}px sans-serif`;
          ctx.fillStyle = '#64748b';
          ctx.textAlign = 'center';
          ctx.fillText(link.relationship, textPos.x, textPos.y);
        }}
        // Draw Rounded Pill Badges for Nodes
        nodeCanvasObject={(
          node: any,
          ctx: CanvasRenderingContext2D,
          globalScale: number
        ) => {
          const query = searchTerm.trim().toLowerCase();
          const isMatched =
            query.length > 0 &&
            (node.name?.toLowerCase().includes(query) ||
              node.label?.toLowerCase().includes(query));

          const labelText = node.name || node.id;
          const fontSize = Math.max(9 / globalScale, 3.2);
          ctx.font = `600 ${fontSize}px sans-serif`;

          const textWidth = ctx.measureText(labelText).width;
          const paddingX = Math.max(8 / globalScale, 3.5);
          const paddingY = Math.max(4 / globalScale, 2);
          const badgeWidth = textWidth + paddingX * 2;
          const badgeHeight = fontSize + paddingY * 2;
          const radius = badgeHeight / 2;

          const x = node.x - badgeWidth / 2;
          const y = node.y - badgeHeight / 2;

          const style = getNodeStyles(node, isMatched);

          // Draw Pill Background
          drawRoundedRect(ctx, x, y, badgeWidth, badgeHeight, radius);
          ctx.fillStyle = style.bg;
          ctx.fill();

          // Draw Pill Border
          ctx.lineWidth = Math.max(1 / globalScale, 0.6);
          ctx.strokeStyle = style.border;
          ctx.stroke();

          // Active / Search Highlight Glow
          if (isMatched) {
            ctx.lineWidth = Math.max(1.8 / globalScale, 1.2);
            ctx.strokeStyle = '#ef4444';
            ctx.stroke();
          }

          // Draw Text Inside Badge
          ctx.fillStyle = style.text;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(labelText, node.x, node.y);
        }}
      />
    </div>
  );
};
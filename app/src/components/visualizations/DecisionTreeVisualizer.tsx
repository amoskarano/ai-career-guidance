import { useRef, useEffect } from 'react';

interface DecisionNode {
  id: string;
  type: 'check' | 'result' | 'alternative';
  label: string;
  status: 'pass' | 'fail' | 'partial' | 'neutral';
  score?: number;
  children?: DecisionNode[];
  explanation?: string;
}

interface DecisionTreeVisualizerProps {
  data: DecisionNode;
  width?: number;
  height?: number;
}

export function DecisionTreeVisualizer({ 
  data, 
  width = 800, 
  height = 400 
}: DecisionTreeVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !data) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = width;
    canvas.height = height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    const nodeRadius = 20;
    const levelHeight = height / 4;
    const startX = width / 2;
    const startY = 40;

    // Draw node function
    const drawNode = (node: DecisionNode, x: number, y: number, level: number) => {
      // Draw connection to parent (if not root)
      if (level > 0) {
        const parentY = y - levelHeight;
        const parentX = x;
        
        ctx.strokeStyle = node.status === 'pass' ? '#22c55e' : 
                         node.status === 'fail' ? '#ef4444' : 
                         node.status === 'partial' ? '#f59e0b' : '#94a3b8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(parentX, parentY + nodeRadius);
        ctx.lineTo(x, y - nodeRadius);
        ctx.stroke();
      }

      // Draw node circle
      ctx.fillStyle = node.status === 'pass' ? '#dcfce7' : 
                     node.status === 'fail' ? '#fee2e2' : 
                     node.status === 'partial' ? '#fef3c7' : '#f1f5f9';
      ctx.strokeStyle = node.status === 'pass' ? '#22c55e' : 
                       node.status === 'fail' ? '#ef4444' : 
                       node.status === 'partial' ? '#f59e0b' : '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, nodeRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Draw icon
      ctx.fillStyle = node.status === 'pass' ? '#22c55e' : 
                     node.status === 'fail' ? '#ef4444' : 
                     node.status === 'partial' ? '#f59e0b' : '#94a3b8';
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const icon = node.status === 'pass' ? '✓' : 
                   node.status === 'fail' ? '✗' : 
                   node.status === 'partial' ? '!' : '•';
      ctx.fillText(icon, x, y);

      // Draw label
      ctx.fillStyle = '#1e293b';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(node.label, x, y + nodeRadius + 15);

      // Draw explanation if exists
      if (node.explanation) {
        ctx.fillStyle = '#64748b';
        ctx.font = '10px sans-serif';
        ctx.fillText(node.explanation, x, y + nodeRadius + 28);
      }

      // Draw score for result nodes
      if (node.type === 'result' && node.score !== undefined) {
        ctx.fillStyle = '#3b82f6';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText(`${node.score}% Match`, x, y + nodeRadius + 42);
      }

      // Draw children
      if (node.children && node.children.length > 0) {
        const childWidth = width / (Math.pow(2, level + 1));
        node.children.forEach((child, i) => {
          const childX = x - childWidth / 2 + (i * childWidth) + childWidth / 2;
          const childY = y + levelHeight;
          drawNode(child, childX, childY, level + 1);
        });
      }
    };

    // Start drawing from root
    drawNode(data, startX, startY, 0);

  }, [data, width, height]);

  return (
    <div className="overflow-x-auto">
      <canvas
        ref={canvasRef}
        style={{ width, height }}
        className="mx-auto"
      />
      <div className="flex justify-center gap-6 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-100 border-2 border-green-500 flex items-center justify-center text-green-600 text-xs">✓</div>
          <span className="text-slate-600">Match</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-yellow-100 border-2 border-yellow-500 flex items-center justify-center text-yellow-600 text-xs">!</div>
          <span className="text-slate-600">Partial</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-red-100 border-2 border-red-500 flex items-center justify-center text-red-600 text-xs">✗</div>
          <span className="text-slate-600">Blocker</span>
        </div>
      </div>
    </div>
  );
}

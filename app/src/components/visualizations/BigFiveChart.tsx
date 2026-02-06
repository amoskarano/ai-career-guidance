import { useRef, useEffect } from 'react';

interface BigFiveScores {
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  neuroticism: number;
}

interface BigFiveChartProps {
  studentScores?: BigFiveScores;
  requiredScores?: Partial<BigFiveScores>;
  width?: number;
  height?: number;
}

export function BigFiveChart({ 
  studentScores, 
  requiredScores, 
  width = 400, 
  height = 300 
}: BigFiveChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = width;
    canvas.height = height;

    const categories = ['Openness', 'Conscientiousness', 'Extraversion', 'Agreeableness', 'Neuroticism'];
    const keys = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'] as const;

    const padding = 80;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const barHeight = chartHeight / categories.length / (studentScores && requiredScores ? 2.5 : 1.5);
    const maxBarWidth = chartWidth - 40;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw axes
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw X-axis labels
    ctx.fillStyle = '#64748b';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 5; i++) {
      const x = padding + (i * maxBarWidth / 5);
      ctx.fillText((i * 20).toString(), x, height - padding + 15);
      
      // Grid line
      ctx.strokeStyle = '#e2e8f0';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(x, padding);
      ctx.lineTo(x, height - padding);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw bars
    categories.forEach((category, i) => {
      const y = padding + (i * chartHeight / categories.length) + chartHeight / categories.length / 2;
      
      // Student bar
      if (studentScores) {
        const studentValue = studentScores[keys[i]];
        const studentWidth = (studentValue / 100) * maxBarWidth;
        const studentY = requiredScores ? y - barHeight / 2 : y - barHeight / 2;
        
        ctx.fillStyle = '#8b5cf6';
        ctx.fillRect(padding, studentY, studentWidth, barHeight);
        
        // Value label
        ctx.fillStyle = '#8b5cf6';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(studentValue.toString(), padding + studentWidth + 5, studentY + barHeight / 2 + 4);
      }

      // Required bar
      if (requiredScores && requiredScores[keys[i]] !== undefined) {
        const requiredValue = requiredScores[keys[i]] || 0;
        const requiredWidth = (requiredValue / 100) * maxBarWidth;
        const requiredY = studentScores ? y + barHeight / 2 : y - barHeight / 2;
        
        ctx.fillStyle = '#f59e0b';
        ctx.globalAlpha = 0.7;
        ctx.fillRect(padding, requiredY, requiredWidth, barHeight);
        ctx.globalAlpha = 1;
        
        // Value label
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(requiredValue.toString(), padding + requiredWidth + 5, requiredY + barHeight / 2 + 4);
      }

      // Y-axis label
      ctx.fillStyle = '#64748b';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(category, padding - 10, y + 4);
    });

    // Legend
    const legendX = width - 80;
    let legendY = 20;
    
    if (studentScores) {
      ctx.fillStyle = '#8b5cf6';
      ctx.fillRect(legendX, legendY, 12, 12);
      ctx.fillStyle = '#64748b';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('You', legendX + 18, legendY + 9);
      legendY += 20;
    }
    
    if (requiredScores) {
      ctx.fillStyle = '#f59e0b';
      ctx.globalAlpha = 0.7;
      ctx.fillRect(legendX, legendY, 12, 12);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#64748b';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Required', legendX + 18, legendY + 9);
    }

    // Title
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Big Five Personality Traits', width / 2, 20);

  }, [studentScores, requiredScores, width, height]);

  return (
    <div className="flex justify-center">
      <canvas
        ref={canvasRef}
        style={{ width, height }}
      />
    </div>
  );
}

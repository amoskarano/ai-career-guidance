import { useRef, useEffect } from 'react';

interface RIASECScores {
  realistic: number;
  investigative: number;
  artistic: number;
  social: number;
  enterprising: number;
  conventional: number;
}

interface RIASECChartProps {
  studentScores?: RIASECScores;
  careerScores?: RIASECScores;
  width?: number;
  height?: number;
}

export function RIASECChart({ 
  studentScores, 
  careerScores, 
  width = 400, 
  height = 300 
}: RIASECChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = width;
    canvas.height = height;

    const categories = ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'];
    const keys = ['realistic', 'investigative', 'artistic', 'social', 'enterprising', 'conventional'] as const;

    const padding = 60;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const barWidth = chartWidth / categories.length / (studentScores && careerScores ? 2.5 : 1.5);
    const maxBarHeight = chartHeight - 40;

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

    // Draw Y-axis labels
    ctx.fillStyle = '#64748b';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
      const y = height - padding - (i * maxBarHeight / 5);
      ctx.fillText((i * 20).toString(), padding - 8, y + 4);
      
      // Grid line
      ctx.strokeStyle = '#e2e8f0';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw bars
    categories.forEach((category, i) => {
      const x = padding + (i * chartWidth / categories.length) + chartWidth / categories.length / 2;
      
      // Student bar
      if (studentScores) {
        const studentValue = studentScores[keys[i]];
        const studentHeight = (studentValue / 100) * maxBarHeight;
        const studentX = careerScores ? x - barWidth / 2 : x - barWidth / 2;
        
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(studentX, height - padding - studentHeight, barWidth, studentHeight);
        
        // Value label
        ctx.fillStyle = '#3b82f6';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(studentValue.toString(), studentX + barWidth / 2, height - padding - studentHeight - 5);
      }

      // Career bar
      if (careerScores) {
        const careerValue = careerScores[keys[i]];
        const careerHeight = (careerValue / 100) * maxBarHeight;
        const careerX = studentScores ? x + barWidth / 2 : x - barWidth / 2;
        
        ctx.fillStyle = '#10b981';
        ctx.fillRect(careerX, height - padding - careerHeight, barWidth, careerHeight);
        
        // Value label
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(careerValue.toString(), careerX + barWidth / 2, height - padding - careerHeight - 5);
      }

      // X-axis label
      ctx.fillStyle = '#64748b';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.save();
      ctx.translate(x, height - padding + 15);
      ctx.rotate(-Math.PI / 6);
      ctx.fillText(category, 0, 0);
      ctx.restore();
    });

    // Legend
    const legendX = width - 80;
    let legendY = 20;
    
    if (studentScores) {
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(legendX, legendY, 12, 12);
      ctx.fillStyle = '#64748b';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('You', legendX + 18, legendY + 9);
      legendY += 20;
    }
    
    if (careerScores) {
      ctx.fillStyle = '#10b981';
      ctx.fillRect(legendX, legendY, 12, 12);
      ctx.fillStyle = '#64748b';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Career', legendX + 18, legendY + 9);
    }

    // Title
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('RIASEC Interest Profile', width / 2, 20);

  }, [studentScores, careerScores, width, height]);

  return (
    <div className="flex justify-center">
      <canvas
        ref={canvasRef}
        style={{ width, height }}
      />
    </div>
  );
}

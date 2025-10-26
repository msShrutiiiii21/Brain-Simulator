import { useEffect, useRef } from 'react';
import p5 from 'p5';

interface BrainSignalCanvasProps {
  focusLevel: number;
}

export default function BrainSignalCanvas({ focusLevel }: BrainSignalCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const p5Instance = useRef<p5 | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const sketch = (p: p5) => {
      const circlePositions = [
        { x: 0.25, y: 0.5 },
        { x: 0.5, y: 0.5 },
        { x: 0.75, y: 0.5 }
      ];

      p.setup = () => {
        p.createCanvas(800, 400);
      };

      p.draw = () => {
        p.background(15, 20, 25);

        circlePositions.forEach((pos) => {
          const x = pos.x * p.width;
          const y = pos.y * p.height;
          
          const baseRadius = 30;
          const maxRadius = 100;
          const radius = baseRadius + focusLevel * (maxRadius - baseRadius);

          const r = Math.floor(255 * focusLevel);
          const g = Math.floor(150 * (1 - focusLevel) + 105 * focusLevel);
          const b = Math.floor(255 * (1 - focusLevel));
          
          p.noStroke();
          
          p.fill(r, g, b, 30);
          p.circle(x, y, radius * 2.2);
          
          p.fill(r, g, b, 60);
          p.circle(x, y, radius * 1.6);
          
          p.fill(r, g, b);
          p.circle(x, y, radius * 2);

          if (focusLevel > 0.7) {
            const pulseRadius = radius * (1 + 0.1 * Math.sin(p.frameCount * 0.1));
            p.stroke(r, g, b, 100);
            p.strokeWeight(2);
            p.noFill();
            p.circle(x, y, pulseRadius * 2.3);
          }
        });
      };
    };

    p5Instance.current = new p5(sketch, canvasRef.current);

    return () => {
      p5Instance.current?.remove();
    };
  }, [focusLevel]);

  return (
    <div 
      ref={canvasRef} 
      className="flex items-center justify-center bg-[#0f1419] rounded-md border-2 border-border overflow-hidden"
      data-testid="canvas-brain-signal"
    />
  );
}

import React, { useEffect, useRef } from 'react';
import {
  canvasBackgroundConfig,
  canvasLinkStrokeStyle,
  createCanvasNodes,
} from '../data/canvasBackgroundConfig';

export const CanvasBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const config = canvasBackgroundConfig;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle nodes for carbon flux / atmospheric sensor representation
    const nodes = createCanvasNodes(width, height);

    let time = 0;

    const render = () => {
      time += config.timeStep;
      ctx.clearRect(0, 0, width, height);

      // Deep ecological gradient backdrop
      const bgGradient = ctx.createLinearGradient(0, 0, width, height);
      config.gradientStops.forEach((stop) => bgGradient.addColorStop(stop.offset, stop.color));
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      // Subtle ambient emerald radial glow
      const glow1 = ctx.createRadialGradient(
        width * config.glow.centerXRatio,
        height * config.glow.centerYRatio,
        config.glow.innerRadius,
        width * config.glow.centerXRatio,
        height * config.glow.centerYRatio,
        width * config.glow.outerRadiusRatio
      );
      config.glow.stops.forEach((stop) => glow1.addColorStop(stop.offset, stop.color));
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, width, height);

      // Draw subtle topological contour wave lines (simulating carbon sink topography)
      ctx.lineWidth = config.waves.lineWidth;
      for (let w = 0; w < config.waves.count; w++) {
        ctx.beginPath();
        const baseHeight = height * (config.waves.baseHeightStart + w * config.waves.baseHeightStep);
        const waveOpacity = config.waves.opacityStart + w * config.waves.opacityStep;
        ctx.strokeStyle = `rgba(52, 211, 153, ${waveOpacity})`;

        for (let x = 0; x <= width; x += config.waves.stepX) {
          const yOffset =
            Math.sin(x * 0.003 + time + w * 0.7) * 28 +
            Math.cos(x * 0.0015 - time * 0.5 + w) * 20;
          const y = baseHeight + yOffset;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // Draw subtle remote sensing grid
      ctx.strokeStyle = config.grid.strokeStyle;
      ctx.lineWidth = config.grid.lineWidth;
      const gridSize = config.grid.size;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw connective atmospheric nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        node.x += node.vx;
        node.y += node.vy;

        // Bounce boundaries
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // Draw node
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.globalAlpha = node.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < config.particles.linkDistance) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = canvasLinkStrokeStyle(dist);
            ctx.lineWidth = config.particles.linkLineWidth;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};

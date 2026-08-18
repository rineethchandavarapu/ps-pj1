import React, { useRef, useEffect } from 'react';

interface DitheringShaderProps {
  shape?: 'wave' | 'sphere' | 'ripple' | 'swirl' | 'warp' | 'dots' | 'simplex';
  type?: '2x2' | '4x4' | '8x8';
  colorBack?: string;
  colorFront?: string;
  pxSize?: number;
  speed?: number;
}

const BAYER_8X8 = [
  [ 0, 48, 12, 60,  3, 51, 15, 63],
  [32, 16, 44, 28, 35, 19, 47, 31],
  [ 8, 56,  4, 52, 11, 59,  7, 55],
  [40, 24, 36, 20, 43, 27, 39, 23],
  [ 2, 50, 14, 62,  1, 49, 13, 61],
  [34, 18, 46, 30, 33, 17, 45, 29],
  [10, 58,  6, 54,  9, 57,  5, 53],
  [42, 26, 38, 22, 41, 25, 37, 21]
];

export const DitheringShader: React.FC<DitheringShaderProps> = ({
  shape = 'wave',
  colorBack = '#001122',
  colorFront = '#ff0088',
  pxSize = 3,
  speed = 0.6
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.ceil((rect.width || 300) / pxSize);
      canvas.height = Math.ceil((rect.height || 150) / pxSize);
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    resizeObserver.observe(canvas);

    const hexToRgb = (hex: string) => {
      const cleaned = hex.replace('#', '');
      const r = parseInt(cleaned.substring(0, 2), 16) || 0;
      const g = parseInt(cleaned.substring(2, 4), 16) || 0;
      const b = parseInt(cleaned.substring(4, 6), 16) || 0;
      return { r, g, b };
    };

    const cBack = hexToRgb(colorBack);
    const cFront = hexToRgb(colorFront);

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) {
        animationId = requestAnimationFrame(render);
        return;
      }

      const imgData = ctx.createImageData(w, h);
      const data = imgData.data;

      time += speed * 0.05;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = (y * w + x) * 4;
          
          // Generate highly dynamic liquid wave logic
          const u = x * 0.06;
          const v = y * 0.06;
          
          // Combined waves for a flowing liquid interference effect
          const w1 = Math.sin(u + time);
          const w2 = Math.cos(v + time * 0.5);
          const cx = u - w * 0.03;
          const cy = v - h * 0.03;
          const w3 = Math.sin(Math.sqrt(cx * cx + cy * cy) - time * 0.7);
          
          const val = (w1 + w2 + w3) / 3.0 * 0.5 + 0.5;

          const threshold = BAYER_8X8[y % 8][x % 8] / 64;
          const active = val > threshold;
          const activeColor = active ? cFront : cBack;

          data[idx] = activeColor.r;
          data[idx + 1] = activeColor.g;
          data[idx + 2] = activeColor.b;
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imgData, 0, 0);
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, [shape, colorBack, colorFront, pxSize, speed]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full object-cover"
      style={{ imageRendering: 'pixelated' }}
    />
  );
};

export default DitheringShader;

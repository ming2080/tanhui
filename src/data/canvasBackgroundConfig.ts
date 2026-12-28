import type { CanvasBackgroundConfig, CanvasParticleNode } from '../types';

/**
 * 登录页画布背景配置：渐变、辉光、波纹、网格与粒子参数集中维护，
 * 数值与抽离前写死在组件内的完全一致，视觉效果不变。
 */
export const canvasBackgroundConfig: CanvasBackgroundConfig = {
  gradientStops: [
    { offset: 0, color: '#040d08' },
    { offset: 0.5, color: '#07170f' },
    { offset: 1, color: '#030a06' },
  ],
  glow: {
    centerXRatio: 0.25,
    centerYRatio: 0.35,
    innerRadius: 50,
    outerRadiusRatio: 0.55,
    stops: [
      { offset: 0, color: 'rgba(16, 185, 129, 0.08)' },
      { offset: 0.7, color: 'rgba(5, 150, 105, 0.02)' },
      { offset: 1, color: 'rgba(0, 0, 0, 0)' },
    ],
  },
  waves: {
    count: 5,
    baseHeightStart: 0.45,
    baseHeightStep: 0.12,
    opacityStart: 0.03,
    opacityStep: 0.015,
    stepX: 15,
    lineWidth: 1,
  },
  grid: { size: 120, strokeStyle: 'rgba(255, 255, 255, 0.02)', lineWidth: 0.8 },
  particles: {
    maxCount: 38,
    widthPerNode: 45,
    speedRange: 0.4,
    radiusBase: 1.2,
    radiusRange: 2,
    alphaBase: 0.2,
    alphaRange: 0.5,
    colors: ['#10B981', '#059669', '#34D399', '#064E3B'],
    linkDistance: 130,
    linkLineWidth: 0.6,
  },
  timeStep: 0.006,
};

/** 粒子数量由画布宽度推导并封顶，与原有口径一致 */
export function canvasNodeCount(width: number): number {
  const { maxCount, widthPerNode } = canvasBackgroundConfig.particles;
  return Math.min(maxCount, Math.floor(width / widthPerNode));
}

/** 按配置区间生成粒子节点，随机分布口径与原有实现一致 */
export function createCanvasNodes(width: number, height: number): CanvasParticleNode[] {
  const p = canvasBackgroundConfig.particles;
  return Array.from({ length: canvasNodeCount(width) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * p.speedRange,
    vy: (Math.random() - 0.5) * p.speedRange,
    radius: Math.random() * p.radiusRange + p.radiusBase,
    alpha: Math.random() * p.alphaRange + p.alphaBase,
    color: p.colors[Math.floor(Math.random() * p.colors.length)],
  }));
}

/** 粒子连线透明度随距离衰减，与原有公式一致 */
export function canvasLinkStrokeStyle(distance: number): string {
  return 'rgba(16, 185, 129, ' + (0.12 - distance / 1100) + ')';
}

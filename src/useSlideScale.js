import { useState, useEffect } from 'react';

const BASE_W = 1920;
const BASE_H = 1080;

export default function useSlideScale() {
  const [dims, setDims] = useState({ w: window.innerWidth, h: window.innerHeight });

  useEffect(() => {
    const onResize = () => setDims({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const scale = Math.min(dims.w / BASE_W, dims.h / BASE_H);
  const offsetX = (dims.w - BASE_W * scale) / 2;
  const offsetY = (dims.h - BASE_H * scale) / 2;

  return { scale, offsetX, offsetY, baseW: BASE_W, baseH: BASE_H };
}

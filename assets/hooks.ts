'use client';

/* ============================================
   VAPORWAVE REACT HOOKS — 可复用 React Hooks
   ============================================ */

import { useEffect, useRef, useState, type RefObject } from 'react';

/* ─── 滚动触发动画 Hook ───
   用法：
   const { ref, isVisible } = useScrollAnimation();

   return (
     <div ref={ref} className={isVisible ? 'vw-fade-in is-visible' : 'vw-fade-in'}>
       Content
     </div>
   );
*/
interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function useScrollAnimation<T extends HTMLElement>(
  options: UseScrollAnimationOptions = {}
): {
  ref: RefObject<T | null>;
  isVisible: boolean;
} {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    once = true,
  } = options;

  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, isVisible };
}

/* ─── 打字机效果 Hook ───
   用法：
   const { text } = useTypewriter('Hello World', { speed: 50 });
*/
interface UseTypewriterOptions {
  speed?: number;
  startDelay?: number;
}

export function useTypewriter(
  text: string,
  options: UseTypewriterOptions = {}
): { text: string; isComplete: boolean } {
  const { speed = 50, startDelay = 0 } = options;
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayText('');
    setIsComplete(false);

    const timeout = setTimeout(() => {
      let index = 0;
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayText(text.slice(0, index + 1));
          index++;
        } else {
          setIsComplete(true);
          clearInterval(interval);
        }
      }, speed);

      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(timeout);
  }, [text, speed, startDelay]);

  return { text: displayText, isComplete };
}

/* ─── 鼠标跟随效果 Hook ───
   用法：
   const { mouseX, mouseY } = useMousePosition();
*/
export function useMousePosition(): { mouseX: number; mouseY: number } {
  const [position, setPosition] = useState({ mouseX: 0, mouseY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({
        mouseX: e.clientX,
        mouseY: e.clientY,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return position;
}

/* ─── 视差效果 Hook ───
   用法：
   const { offsetX, offsetY } = useParallax(ref, { sensitivity: 0.1 });
*/
interface UseParallaxOptions {
  sensitivity?: number;
}

export function useParallax<T extends HTMLElement>(
  ref: RefObject<T | null>,
  options: UseParallaxOptions = {}
): { offsetX: number; offsetY: number } {
  const { sensitivity = 0.05 } = options;
  const [offset, setOffset] = useState({ offsetX: 0, offsetY: 0 });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      setOffset({
        offsetX: (e.clientX - centerX) * sensitivity,
        offsetY: (e.clientY - centerY) * sensitivity,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [ref, sensitivity]);

  return offset;
}

/* ─── 计数动画 Hook ───
   用法：
   const count = useCountUp(1000, { duration: 2000 });
*/
interface UseCountUpOptions {
  start?: number;
  duration?: number;
  startOnMount?: boolean;
}

export function useCountUp(
  end: number,
  options: UseCountUpOptions = {}
): number {
  const { start = 0, duration = 2000, startOnMount = true } = options;
  const [count, setCount] = useState(startOnMount ? start : 0);

  useEffect(() => {
    if (!startOnMount) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing function (ease-out)
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * (end - start) + start));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, start, duration, startOnMount]);

  return count;
}

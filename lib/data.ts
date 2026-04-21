import type { Card, Stat, ContactButton, NavItem } from './types';

export const navItems: NavItem[] = [
  { label: 'Works', href: '#works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const cards: Card[] = [
  {
    id: 'neon-city',
    icon: '◇',
    title: 'NEON CITY',
    description: '赛博朋克都市夜景探索，三维空间中的霓虹灯光与建筑互动。',
    tags: ['3D', 'WebGL'],
  },
  {
    id: 'synthwave',
    icon: '△',
    title: 'SYNTHWAVE',
    description: '复古未来主义音乐可视化，实时音频驱动的粒子系统。',
    tags: ['Audio', 'Canvas'],
  },
  {
    id: 'pixel-garden',
    icon: '○',
    title: 'PIXEL GARDEN',
    description: '像素艺术生成器，将日常照片转化为 8-bit 复古艺术风格。',
    tags: ['AI', 'Generative'],
  },
  {
    id: 'void-exe',
    icon: '□',
    title: 'VOID.EXE',
    description: '创意编程实验场，探索 SVG 动画与 Web Audio 的无限可能。',
    tags: ['Creative Code'],
  },
  {
    id: 'chrome-dream',
    icon: '☆',
    title: 'CHROME DREAM',
    description: '金属质感界面设计，Chrome 反射与渐变光晕的视觉研究。',
    tags: ['CSS', '3D'],
  },
  {
    id: 'retro-os',
    icon: '▽',
    title: 'RETRO OS',
    description: '复古操作系统界面模拟，重现 Windows 95 时代的界面美学。',
    tags: ['UI', 'History'],
  },
];

export const stats: Stat[] = [
  { value: '∞', label: 'Hours Coded' },
  { value: '6+', label: 'Years Creating' },
  { value: '42', label: 'Projects Shipped' },
];

export const contactButtons: ContactButton[] = [
  { label: '发送消息', icon: '⟵', href: '#', primary: true },
  { label: 'GitHub', icon: '◎', href: '#' },
  { label: 'Twitter', icon: '◇', href: '#' },
];

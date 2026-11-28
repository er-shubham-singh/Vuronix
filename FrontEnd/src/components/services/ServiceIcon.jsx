import React from 'react';
import {
  FileSpreadsheet,
  Globe,
  Image,
  MessageSquareCode,
  PackageCheck,
  RotateCcw,
  Share2,
  Smartphone,
  Store,
  TrendingUp
} from 'lucide-react';
import {
  AnimatedBlocksIcon,
  AnimatedCpuIcon,
  AnimatedMegaphoneIcon,
  AnimatedSparklesIcon,
  MovingCartIcon,
  MovingTruckIcon
} from '../ui/AnimatedIcons';

export const serviceIconMap = {
  Globe,
  Smartphone,
  Cpu: AnimatedCpuIcon,
  MessageSquareCode,
  TrendingUp,
  Sparkles: AnimatedSparklesIcon,
  ShoppingBag: MovingCartIcon,
  Image,
  Megaphone: AnimatedMegaphoneIcon,
  Share2,
  PackageCheck,
  FileSpreadsheet,
  Truck: MovingTruckIcon,
  RotateCcw,
  Boxes: AnimatedBlocksIcon,
  Store
};

export default function ServiceIcon({ iconName, className = 'w-5 h-5', animated = false }) {
  const IconComp = serviceIconMap[iconName] || Globe;

  if (!animated) {
    return <IconComp className={className} />;
  }

  let extraAnim = 'animate-icon-3d';
  if (iconName === 'Globe') extraAnim = 'animate-spin-slow';
  else if (iconName === 'RotateCcw') extraAnim = 'animate-spin-slow';
  else if (
    iconName === 'Truck' ||
    iconName === 'Megaphone' ||
    iconName === 'ShoppingBag' ||
    iconName === 'Cpu' ||
    iconName === 'Sparkles' ||
    iconName === 'Boxes'
  ) {
    extraAnim = '';
  }

  return <IconComp className={`${className} ${extraAnim}`.trim()} />;
}

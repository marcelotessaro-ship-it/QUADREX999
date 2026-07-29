import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'panel' | 'card' | 'light' | 'dark';
  glowColor?: 'amber' | 'emerald' | 'blue' | 'none';
  onClick?: () => void;
  hoverable?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  variant = 'card',
  glowColor = 'none',
  onClick,
  hoverable = false
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'panel':
        return 'glass-panel rounded-3xl p-6 md:p-8';
      case 'light':
        return 'glass-panel-light rounded-2xl p-5 md:p-6';
      case 'dark':
        return 'bg-slate-950/80 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl';
      case 'card':
      default:
        return 'glass-card rounded-2xl p-5 md:p-6';
    }
  };

  const getGlowStyles = () => {
    switch (glowColor) {
      case 'amber':
        return 'shadow-[0_0_25px_rgba(250,204,21,0.15)] border-amber-400/30';
      case 'emerald':
        return 'shadow-[0_0_25px_rgba(16,185,129,0.15)] border-emerald-500/30';
      case 'blue':
        return 'shadow-[0_0_25px_rgba(37,99,235,0.15)] border-blue-500/30';
      case 'none':
      default:
        return '';
    }
  };

  const interactiveStyles = hoverable || onClick
    ? 'cursor-pointer transition-all duration-300 hover:scale-[1.01] hover:border-amber-400/40 active:scale-[0.99]'
    : '';

  return (
    <div
      onClick={onClick}
      className={`${getVariantStyles()} ${getGlowStyles()} ${interactiveStyles} ${className}`}
    >
      {children}
    </div>
  );
};

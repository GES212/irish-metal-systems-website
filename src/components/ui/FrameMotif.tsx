import clsx from 'clsx';

interface FrameMotifProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function FrameMotif({ className, size = 'md' }: FrameMotifProps) {
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
  };

  return (
    <div className={clsx('relative', sizeClasses[size], className)}>
      <div className="absolute inset-0 border border-white/10" />
      <div className="absolute inset-1.5 border border-white/20" />
    </div>
  );
}

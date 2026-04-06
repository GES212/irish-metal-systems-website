import type { ReactNode } from 'react';

interface FadeInProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  duration?: number;
  className?: string;
}

const delayMap: Record<string, string> = {
  '0.06': '1',
  '0.08': '1',
  '0.1': 's',
  '0.12': '2',
  '0.15': 'm',
  '0.2': 'm',
  '0.24': '4',
  '0.3': 'l',
};

function getDelayAttr(delay: number): string | undefined {
  if (delay <= 0) return undefined;
  const key = Object.keys(delayMap).reduce((prev, curr) =>
    Math.abs(parseFloat(curr) - delay) < Math.abs(parseFloat(prev) - delay) ? curr : prev
  );
  return delayMap[key];
}

export default function FadeIn({
  children,
  direction = 'up',
  delay = 0,
  className,
}: FadeInProps) {
  const animateValue = direction === 'none' ? 'fade' : direction;
  const delayAttr = getDelayAttr(delay);

  return (
    <div
      data-animate={animateValue}
      {...(delayAttr ? { 'data-delay': delayAttr } : {})}
      className={className}
    >
      {children}
    </div>
  );
}

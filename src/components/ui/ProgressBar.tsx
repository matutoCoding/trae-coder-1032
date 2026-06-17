import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

type ProgressColor = 'grotto' | 'stone' | 'success' | 'warning' | 'danger' | 'info';

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: ProgressColor;
  showLabel?: boolean;
  showPercentage?: boolean;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  className?: string;
}

const colorMap: Record<ProgressColor, string> = {
  grotto: 'bg-grotto-600',
  stone: 'bg-stone-500',
  success: 'bg-green-500',
  warning: 'bg-yellow-500',
  danger: 'bg-red-500',
  info: 'bg-blue-500',
};

const sizeMap = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4',
};

export function ProgressBar({
  value,
  max = 100,
  color = 'grotto',
  showLabel = false,
  showPercentage = true,
  size = 'md',
  animated = true,
  className,
}: ProgressBarProps) {
  const [displayWidth, setDisplayWidth] = useState(0);
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayWidth(percentage);
    }, 100);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className={cn('w-full', className)}>
      {(showLabel || showPercentage) && (
        <div className="flex justify-between items-center mb-1.5">
          {showLabel && (
            <span className="text-sm font-medium text-stone-600">
              {value} / {max}
            </span>
          )}
          {showPercentage && (
            <span className="text-sm font-medium text-grotto-600">
              {percentage.toFixed(0)}%
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          'w-full rounded-full overflow-hidden bg-grotto-100',
          sizeMap[size]
        )}
      >
        <div
          className={cn(
            'h-full rounded-full transition-all ease-out',
            colorMap[color],
            animated ? 'duration-1000' : 'duration-0'
          )}
          style={{ width: `${displayWidth}%` }}
        />
      </div>
    </div>
  );
}

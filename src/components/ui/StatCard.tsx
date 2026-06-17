import { useEffect, useState } from 'react';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number;
  unit?: string;
  trend?: number;
  trendType?: 'up' | 'down' | 'neutral';
  icon: LucideIcon;
  color?: 'grotto' | 'stone' | 'heritage' | 'primary';
  className?: string;
}

const colorMap = {
  grotto: 'bg-grotto-100 text-grotto-600',
  stone: 'bg-stone-100 text-stone-600',
  heritage: 'bg-heritage-cream text-heritage-ochre',
  primary: 'bg-grotto-600 text-white',
};

export function StatCard({
  title,
  value,
  unit,
  trend,
  trendType = 'neutral',
  icon: Icon,
  color = 'grotto',
  className,
}: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  const TrendIcon = trendType === 'up' ? TrendingUp : trendType === 'down' ? TrendingDown : Minus;
  const trendColor = trendType === 'up' ? 'text-green-600' : trendType === 'down' ? 'text-red-500' : 'text-stone-500';

  return (
    <div
      className={cn(
        'grotto-stat-card group hover:scale-[1.02] transition-transform duration-300',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-stone-500 mb-1">{title}</p>
          <div
            className={cn(
              'flex items-baseline gap-1 transition-all duration-700',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            )}
          >
            <span className="text-3xl font-bold text-grotto-800">
              {displayValue.toLocaleString()}
            </span>
            {unit && <span className="text-sm text-stone-500">{unit}</span>}
          </div>
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              <TrendIcon className={cn('w-4 h-4', trendColor)} />
              <span className={cn('text-sm font-medium', trendColor)}>
                {trend > 0 ? '+' : ''}
                {trend}%
              </span>
              <span className="text-xs text-stone-400 ml-1">较上期</span>
            </div>
          )}
        </div>
        <div
          className={cn(
            'p-3 rounded-xl transition-all duration-300 group-hover:scale-110',
            colorMap[color]
          )}
        >
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}

import { CheckCircle, AlertTriangle, XCircle, Info, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';

type StatusType = 'success' | 'warning' | 'danger' | 'info' | 'default';

interface StatusBadgeProps {
  status: string;
  type?: StatusType;
  showIcon?: boolean;
  className?: string;
}

const statusConfig: Record<StatusType, {
  bg: string;
  text: string;
  border: string;
  dot: string;
  icon: typeof CheckCircle;
}> = {
  success: {
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
    dot: 'bg-green-500',
    icon: CheckCircle,
  },
  warning: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-700',
    border: 'border-yellow-200',
    dot: 'bg-yellow-500',
    icon: AlertTriangle,
  },
  danger: {
    bg: 'bg-red-50',
    text: 'text-red-700',
    border: 'border-red-200',
    dot: 'bg-red-500',
    icon: XCircle,
  },
  info: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    dot: 'bg-blue-500',
    icon: Info,
  },
  default: {
    bg: 'bg-grotto-50',
    text: 'text-grotto-700',
    border: 'border-grotto-200',
    dot: 'bg-grotto-500',
    icon: Circle,
  },
};

export function StatusBadge({
  status,
  type = 'default',
  showIcon = true,
  className,
}: StatusBadgeProps) {
  const config = statusConfig[type];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all duration-200',
        config.bg,
        config.text,
        config.border,
        className
      )}
    >
      {showIcon ? (
        <Icon className="w-3.5 h-3.5" />
      ) : (
        <span className={cn('w-2 h-2 rounded-full', config.dot)} />
      )}
      {status}
    </span>
  );
}

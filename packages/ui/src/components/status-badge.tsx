import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn, getStatusColor, getRiskLevelColor } from '../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
        secondary:
          'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
        destructive:
          'border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80',
        outline: 'text-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  status: string;
  type?: 'status' | 'risk';
}

const StatusBadge = React.forwardRef<HTMLDivElement, StatusBadgeProps>(
  ({ className, variant = 'outline', status, type = 'status', ...props }, ref) => {
    const colorClass = type === 'risk' 
      ? getRiskLevelColor(status as 'green' | 'amber' | 'red')
      : getStatusColor(status);
    
    return (
      <div
        className={cn(
          badgeVariants({ variant }),
          colorClass,
          className
        )}
        ref={ref}
        {...props}
      >
        {status}
      </div>
    );
  }
);
StatusBadge.displayName = 'StatusBadge';

export { StatusBadge, badgeVariants };
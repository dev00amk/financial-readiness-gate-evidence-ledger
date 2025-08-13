import * as React from 'react';
import { CheckCircle, AlertCircle, Clock, Info } from 'lucide-react';
import type { ReadinessResult } from '@frg/types';

import { cn, formatDateTime } from '../lib/utils';
import { StatusBadge } from './status-badge';

export interface ReadinessIndicatorProps {
  result: ReadinessResult;
  showDetails?: boolean;
  className?: string;
}

const ReadinessIndicator = React.forwardRef<HTMLDivElement, ReadinessIndicatorProps>(
  ({ result, showDetails = false, className, ...props }, ref) => {
    const { readiness, blockers, riskFlags, computedAt, confidence } = result;

    const getIcon = () => {
      switch (readiness) {
        case 'Ready':
          return <CheckCircle className="h-5 w-5 text-green-600" />;
        case 'NotReady':
          return <AlertCircle className="h-5 w-5 text-red-600" />;
        default:
          return <Clock className="h-5 w-5 text-yellow-600" />;
      }
    };

    const getColor = () => {
      switch (readiness) {
        case 'Ready':
          return 'border-green-200 bg-green-50';
        case 'NotReady':
          return 'border-red-200 bg-red-50';
        default:
          return 'border-yellow-200 bg-yellow-50';
      }
    };

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-lg border p-4',
          getColor(),
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          {getIcon()}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <StatusBadge status={readiness} />
              <span className="text-sm text-muted-foreground">
                Confidence: {Math.round(confidence * 100)}%
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Assessed {formatDateTime(computedAt)}
            </p>
          </div>
        </div>

        {showDetails && (
          <div className="mt-4 space-y-3">
            {blockers.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-red-900 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  Blockers ({blockers.length})
                </h4>
                <ul className="mt-2 space-y-1">
                  {blockers.map((blocker) => (
                    <li
                      key={blocker.id}
                      className="text-sm text-red-800 bg-red-100 rounded px-2 py-1"
                    >
                      <span className="font-medium">{blocker.type}:</span>{' '}
                      {blocker.description}
                      {blocker.jurisdictionPack && (
                        <span className="text-xs ml-2 opacity-75">
                          ({blocker.jurisdictionPack})
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {riskFlags.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-orange-900 flex items-center gap-2">
                  <Info className="h-4 w-4" />
                  Risk Flags ({riskFlags.length})
                </h4>
                <ul className="mt-2 space-y-1">
                  {riskFlags.map((flag) => (
                    <li
                      key={flag.id}
                      className="text-sm text-orange-800 bg-orange-100 rounded px-2 py-1"
                    >
                      <span className="font-medium">{flag.type}:</span>{' '}
                      {flag.description}
                      <span className={cn(
                        "text-xs ml-2 px-1 rounded",
                        flag.severity === 'critical' && "bg-red-200 text-red-800",
                        flag.severity === 'high' && "bg-orange-200 text-orange-800",
                        flag.severity === 'medium' && "bg-yellow-200 text-yellow-800",
                        flag.severity === 'low' && "bg-blue-200 text-blue-800"
                      )}>
                        {flag.severity}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.jurisdictionPacks.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-900 flex items-center gap-2">
                  <Info className="h-4 w-4" />
                  Jurisdiction Packs
                </h4>
                <div className="mt-2 flex flex-wrap gap-1">
                  {result.jurisdictionPacks.map((pack) => (
                    <span
                      key={pack}
                      className="text-xs bg-gray-100 text-gray-800 rounded px-2 py-1"
                    >
                      {pack}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }
);
ReadinessIndicator.displayName = 'ReadinessIndicator';

export { ReadinessIndicator };
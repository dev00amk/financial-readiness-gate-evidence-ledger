import * as React from 'react';
import { AlertTriangle, X } from 'lucide-react';

import { Button } from './button';
import { cn } from '../lib/utils';

export interface QuickExitProps {
  enabled?: boolean;
  onExit?: () => void;
  coverUrl?: string;
  className?: string;
}

const QuickExit = React.forwardRef<HTMLDivElement, QuickExitProps>(
  ({ enabled = true, onExit, coverUrl = 'https://weather.com', className, ...props }, ref) => {
    const handleQuickExit = React.useCallback(() => {
      // Clear sensitive data from session/local storage
      sessionStorage.clear();
      
      // Clear form data
      const forms = document.querySelectorAll('form');
      forms.forEach(form => form.reset());
      
      // Clear any sensitive input fields
      const sensitiveInputs = document.querySelectorAll('input[type="password"], input[type="text"], textarea');
      sensitiveInputs.forEach(input => {
        (input as HTMLInputElement).value = '';
      });
      
      // Redirect to cover page
      if (coverUrl) {
        window.location.replace(coverUrl);
      } else {
        window.history.replaceState({}, '', '/');
        window.location.reload();
      }
      
      onExit?.();
    }, [coverUrl, onExit]);

    if (!enabled) return null;

    return (
      <div
        ref={ref}
        className={cn(
          'fixed top-4 right-4 z-50',
          className
        )}
        {...props}
      >
        <Button
          variant="emergency"
          size="sm"
          onClick={handleQuickExit}
          className="flex items-center gap-2 shadow-lg"
          title="Quick Exit - Immediately leave this page (Shortcut: Ctrl+Shift+X)"
        >
          <AlertTriangle className="h-4 w-4" />
          <span className="hidden sm:inline">Quick Exit</span>
          <X className="h-4 w-4" />
        </Button>
      </div>
    );
  }
);
QuickExit.displayName = 'QuickExit';

// Global keyboard shortcut hook
export const useQuickExitShortcut = (onExit: () => void, enabled = true) => {
  React.useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Ctrl+Shift+X for quick exit
      if (event.ctrlKey && event.shiftKey && event.key === 'X') {
        event.preventDefault();
        onExit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onExit, enabled]);
};

export { QuickExit };
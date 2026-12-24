import * as React from 'react';
import { cn } from '@/lib/utils';

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        'flex min-h-[100px] w-full rounded-md border border-graphite-300 bg-white px-3 py-2.5 text-sm text-navy-900 ring-offset-white transition-colors placeholder:text-graphite-400 focus-visible:border-electric-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500/25 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = 'Textarea';

export { Textarea };


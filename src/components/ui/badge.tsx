import { cn } from '../../lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {}

const Badge = ({ className, ...props }: BadgeProps) => {
  return (
    <div
      className={cn('inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]', className)}
      style={{ backgroundColor: 'var(--surface)', color: 'var(--text)' }}
      {...props}
    />
  );
};

export default Badge;

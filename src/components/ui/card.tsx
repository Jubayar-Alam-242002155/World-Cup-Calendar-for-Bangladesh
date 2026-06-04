import { cn } from '../../lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

const Card = ({ className, ...props }: CardProps) => {
  return (
    <div
      className={cn('rounded-3xl border p-6 shadow-glow backdrop-blur-xl', className)}
      style={{ backgroundColor: 'var(--card)', borderColor: 'var(--card-border)', boxShadow: 'var(--shadow)' }}
      {...props}
    />
  );
};

export default Card;

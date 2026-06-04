import { cn } from '../../lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = ({ className, ...props }: InputProps) => {
  return (
    <input
      className={cn(
        'w-full rounded-2xl border px-4 py-3 text-sm shadow-sm outline-none transition focus:ring-2',
        className
      )}
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}
      {...props}
    />
  );
};

export default Input;

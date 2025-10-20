import { FC, ReactNode } from 'react';
import clsx from 'clsx';

interface TextProps {
  children: ReactNode;
  as?: 'p' | 'span' | 'strong' | 'div';
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'muted';
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const Text: FC<TextProps> = ({
  children,
  as: Component = 'p',
  size = 'md',
  color = 'primary',
  align = 'left',
  className
}) => {
  return (
    <Component
      className={clsx(
        'm-0',
        {
          'text-sm': size === 'sm',
          'text-base': size === 'md',
          'text-lg': size === 'lg',
          'text-gray-900': color === 'primary',
          'text-gray-600': color === 'secondary',
          'text-gray-400': color === 'muted',
          'text-left': align === 'left',
          'text-center': align === 'center',
          'text-right': align === 'right',
        },
        className
      )}
    >
      {children}
    </Component>
  );
};

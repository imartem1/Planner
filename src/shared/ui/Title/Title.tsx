import { FC, ReactNode } from 'react';
import clsx from 'clsx';

interface TitleProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  weight?: 'regular' | 'semibold' | 'bold';
  color?: 'primary' | 'secondary' | 'muted';
  align?: 'left' | 'center' | 'right';
  className?: string;
}

/**
 * Title — типизированный компонент заголовка из UI‑Kit.
 * Используется для единообразия типографики в проекте.
 */
export const Title: FC<TitleProps> = ({
  children,
  as: Component = 'h1',
  weight = 'semibold',
  color = 'primary',
  align = 'left',
  className
}) => {
  return (
    <Component
      className={clsx(
        'm-0 tracking-tight',
        {
          'font-normal': weight === 'regular',
          'font-semibold': weight === 'semibold',
          'font-bold': weight === 'bold',
          'text-gray-900': color === 'primary',
          'text-gray-600': color === 'secondary',
          'text-gray-400': color === 'muted',
          'text-left': align === 'left',
          'text-center': align === 'center',
          'text-right': align === 'right',
          'text-3xl': Component === 'h1',
          'text-2xl': Component === 'h2',
          'text-xl': Component === 'h3',
        },
        className
      )}
    >
      {children}
    </Component>
  );
};

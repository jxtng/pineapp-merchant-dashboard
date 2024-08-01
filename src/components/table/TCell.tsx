import { classNames } from '@/src/utils/function';
import { ReactNode } from 'react';

const TCell = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <td
      className={classNames(
        className ?? 'py-4 px-3 text-sm',
        'whitespace-nowrap first-of-type:pl-6 font-medium text-gray-900'
      )}
    >
      {children}
    </td>
  );
};

export default TCell;

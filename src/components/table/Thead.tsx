import { classNames } from '@/src/utils/function';
import { ReactNode } from 'react';

const Thead = ({
  text,
  className,
  children,
}: {
  text?: string;
  className?: string;
  children?: ReactNode;
}) => {
  return (
    <th
      scope="col"
      className={classNames(
        'text-left font-semibold py-4 px-3 text-sm first-of-type:pl-6  capitalize',
        className ?? 'text-gray-900'
      )}
    >
      {text ?? children}
    </th>
  );
};

export default Thead;

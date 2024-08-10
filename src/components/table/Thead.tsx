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
        'text-left font-semibold text-gray-900 capitalize',
        className ?? 'py-4 px-3 text-sm first-of-type:pl-6'
      )}
    >
      {text ?? children}
    </th>
  );
};

export default Thead;

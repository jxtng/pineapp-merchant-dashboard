import { ReactNode } from 'react';

const TCell = ({ children }: { children: ReactNode }) => {
  return (
    <td className="whitespace-nowrap px-3 first-of-type:pl-6 py-4 text-sm font-medium text-gray-900">
      {children}
    </td>
  );
};

export default TCell;

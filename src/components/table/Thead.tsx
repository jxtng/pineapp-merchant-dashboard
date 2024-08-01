import { classNames } from '@/src/utils/function';

const Thead = ({ text, className }: { text: string; className?: string }) => {
  return (
    <th
      scope="col"
      className={classNames(
        'text-left font-semibold text-gray-900 capitalize',
        className ?? 'py-4 px-3 text-sm first-of-type:pl-6'
      )}
    >
      {text}
    </th>
  );
};

export default Thead;

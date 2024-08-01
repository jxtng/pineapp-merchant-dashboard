import { classNames } from '@/src/utils/function';

const Thead = ({ text, className }: { text: string; className?: string }) => {
  return (
    <th
      scope="col"
      className={classNames(
        className ?? 'py-4 px-3 text-sm',
        'text-left first-of-type:pl-6 font-semibold text-gray-900 capitalize'
      )}
    >
      {text}
    </th>
  );
};

export default Thead;

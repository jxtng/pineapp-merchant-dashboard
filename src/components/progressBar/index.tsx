import { classNames } from '@/src/utils/function';

const ProgressBar = ({
  percentage,
  color,
  height,
}: {
  percentage: number;
  height?: string;
  color?: string;
}) => {
  return (
    <div
      className={classNames(
        height ?? 'h-4',
        'bg-[#E8E8E8] w-full rounded-full'
      )}
    >
      <div
        className={classNames(
          percentage < 30 ? 'bg-[#D0342C]' : color ?? 'bg-[#269447]',
          height ?? 'h-4',
          'rounded-full '
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

export default ProgressBar;

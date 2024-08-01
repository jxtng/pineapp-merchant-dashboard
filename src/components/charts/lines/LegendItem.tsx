import { classNames } from '@/src/utils/function';

type Props = {
  legendColor: string;
  text: string;
  className?: string;
};
const LegendItem = ({ legendColor, text, className }: Props) => {
  return (
    <div className="flex gap-2.5 items-center flex-1">
      <div
        className={classNames(
          legendColor ?? 'bg-green',
          'w-[28.18px] h-[10.7px] rounded-[100.66px]'
        )}
      />
      <p
        className={classNames(
          className ??
            'text-[16.11px] leading-[24.3px] font-[300] text-[#333333]'
        )}
      >
        {text}
      </p>
    </div>
  );
};

export default LegendItem;

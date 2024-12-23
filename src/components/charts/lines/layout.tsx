import { ReactNode } from 'react';
import { PlainButton, PrimaryButton } from '../../button/button';
import { classNames } from '@/src/utils/function';
import LegendItem from './LegendItem';

type Props = {
  children?: ReactNode;
  containerClass?: string;
  legends?: ReactNode;
  activeGraph?: string;
  setActiveGraph?: (x: string) => void;
};

function LineChartlayout({
  children,
  containerClass,
  legends,
  activeGraph,
  setActiveGraph,
}: Props) {
  return (
    <div
      className={classNames(
        containerClass ?? 'border-[#FD7634] bg-white',
        'p-5 w-full gap-5 border-[1px] font-manrope  rounded-md'
      )}
    >
      <div className="flex gap-y-3 flex-col lg:flex-row items-start justify-between">
        <div className="flex flex-col gap-3 w-full">
          <p className="text-[25px] font-[500] leading-[37.5px]">OverView</p>
        </div>
        <div className="flex flex-row lg:flex-nowrap flex-wrap gap-3">
          <PlainButton
            active={activeGraph === 'daily'}
            onClick={() => (setActiveGraph ? setActiveGraph('daily') : {})}
          >
            Daily
          </PlainButton>
          <PlainButton
            active={activeGraph === 'weekly'}
            onClick={() => (setActiveGraph ? setActiveGraph('weekly') : {})}
          >
            Weekly
          </PlainButton>
          <PlainButton
            active={activeGraph === 'monthly'}
            onClick={() => (setActiveGraph ? setActiveGraph('monthly') : {})}
          >
            Month
          </PlainButton>
          <PlainButton
            active={activeGraph === 'yearly'}
            onClick={() => (setActiveGraph ? setActiveGraph('yearly') : {})}
          >
            Year
          </PlainButton>
          <PrimaryButton variant="transparent">Download</PrimaryButton>
        </div>
      </div>
      {legends ?? (
        <div className="flex gap-4 flex-row">
          <LegendItem legendColor="bg-[#137C43]" text="Sales" />
          <LegendItem legendColor="bg-[#756DCB]" text="Revenue" />
        </div>
      )}
      <div>{children}</div>
    </div>
  );
}

export default LineChartlayout;

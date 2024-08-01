import { PrimaryButton } from '@/src/components/button/button';
import React from 'react';
import dataLine from '@/src/assets/dashboardIcons/data-line.svg';
import aiAvatar from '@/src/assets/dashboardIcons/ai-avatar.svg';
import Image from 'next/image';
import { classNames } from '@/src/utils/function';
import LineChartlayout from '@/src/components/charts/lines/layout';
import { GridLinesChart } from '@/src/components/charts/lines/lines';
import LegendItem from '@/src/components/charts/lines/LegendItem';
import { AiLinesChart } from '@/src/components/charts/lines/AiLineChart';

function CardItem({ title, value, description, icon, percentage }: any) {
  return (
    <div className="bg-white shadow-[0_3px_8px_rgba(0,0,0,0.24)] rounded-[1.7375rem] p-4">
      <div className="flex justify-between items-center gap-4">
        <div className="bg-green rounded-full h-16 w-16 xxl:h-[5.9437rem] xxl:w-[5.9437rem] grid place-items-center p-3">
          <Image src={icon} alt="icon" />
        </div>
        <div>
          <PrimaryButton variant="transparent" className="h-12">
            View Details
          </PrimaryButton>
        </div>
      </div>

      <h3 className="text-lg font-bold mt-4">{title}</h3>

      <div className="bg-[#E8E8E8] w-full h-4 rounded-full mt-4">
        <div
          className={classNames(
            percentage < 30 ? 'bg-[#D0342C]' : 'bg-green',
            ' h-4 rounded-full '
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <h2 className="font-bold xl:text-xl xxl:text-[35.66px] xxl:leading-[39.62px]">
        {value}
      </h2>

      <p className="text-gray-600 mt-4">{description}</p>
    </div>
  );
}

const GenerativeAi = ({ selected }: { selected: Record<string, any> }) => {
  return (
    <section>
      <div className="grid sm:grid-cols-2 gap-4">
        {cardStats.map((item) => (
          <CardItem key={item.title} {...item} />
        ))}
      </div>
      <div>
        <LineChartlayout
          legends={
            <div className="flex gap-4 mt-4 max-md:flex-wrap">
              <LegendItem
                legendColor="bg-[#137C43]"
                text="Potential Consumer Turnover"
                className="text-xs whitespace-nowrap"
              />
              <LegendItem
                legendColor="bg-[#756DCB]"
                text="Potential Revenue Turnover"
                className="text-xs whitespace-nowrap"
              />
              <LegendItem
                legendColor="bg-[#CD7F32]"
                text="Potential Mitigant"
                className="text-xs whitespace-nowrap"
              />
              <LegendItem
                legendColor="bg-[#E70000]"
                text="Potential Risks"
                className="text-xs whitespace-nowrap"
              />
            </div>
          }
        >
          <AiLinesChart />
        </LineChartlayout>
      </div>
      <div className="flex gap-4 items-center">
        <div className="h-[138px] overflow-hidden">
          <Image src={aiAvatar} alt="ai avatar" className="h-full w-auto" />
        </div>
        <div className="border border-green/[44%] py-2.5 px-5 xxl:px-12">
          Based on the Analytics above, this merchant should be classified as
          Tier 1 Business Class. Clearly this business will grow by 52,6% over
          the next 6 months considering all the environmental and generative
          variables
        </div>
      </div>
    </section>
  );
};

export default GenerativeAi;

const cardStats = [
  {
    title: 'Potential Consumer Turnover',
    value: '3052',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra condimentum eget purus in. Consectetur aget.',
    details_link: 'View Details',
    icon: dataLine,
    percentage: 40,
  },
  {
    title: 'Potential Revenue Turnover',
    value: '₦29,935,000.90',
    isMoney: true,
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra condimentum eget purus in. Consectetur aget.',
    details_link: 'View Details',
    icon: dataLine,
    percentage: 40,
  },
  {
    title: 'Potential Risks',
    value: '23%',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra condimentum eget purus in. Consectetur aget.',
    details_link: 'View Details',
    icon: dataLine,
    percentage: 23,
  },
  {
    title: 'Potential Mitigants',
    value: '74%',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra condimentum eget purus in. Consectetur aget.',
    details_link: 'View Details',
    icon: dataLine,
    percentage: 74,
  },
];

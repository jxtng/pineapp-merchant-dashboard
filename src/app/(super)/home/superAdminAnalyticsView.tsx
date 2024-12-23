import { merchantCategories } from '@/src/utils/mockdata';
import Select from '@/src/components/select/select';
import { BarChart } from '@mui/x-charts';
import { useMediaQuery } from '@mui/material';
import React from 'react';
import { FaAngleLeft } from 'react-icons/fa6';
const uData = [4000, 3000, 2000, 2780, 1890];
const xLabels = [
  'AYZ Mall',
  'Abuja Native Garden',
  'Abuja Native Garden 2',
  'Abuja Native Garden 3',
  'Abuja Native Garden 4',
];
const SuperAdminAnalyticsView = ({
  setActiveView,
}: {
  setActiveView: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const matches = useMediaQuery('(max-width:600px)');

  return (
    <div className="mt-6">
      <button
        className="text-[#D0342C] flex items-center mb-4"
        onClick={() => setActiveView('main')}
      >
        <FaAngleLeft /> Go back
      </button>
      <span>Merchant's Performance</span>
      <section>
        <div className="flex justify-between items-center gap-4 py-[2.1875rem] xxl:pt-[5.4356rem]">
          <div>
            <Select
              name="merchant"
              placeholder="Today"
              options={merchantCategories}
              icon={true}
            />
          </div>
          <button
            onClick={() => setActiveView('details')}
            className="text-green cursor-pointer max-md:text-xs hover:text-green/50"
          >
            View More Details
          </button>
        </div>
        <p className="text-center">
          <span>Current Highest:</span>
          <span className="text-green font-bold">AYZ Mall</span>
        </p>{' '}
        <div className="w-max mx-auto">
          <BarChart
            xAxis={[
              {
                scaleType: 'band',
                data: xLabels,
                valueFormatter: (label, context) =>
                  context.location === 'tick' && label.length > 22
                    ? `${label.substring(0, 20)}...`
                    : label,
              },
            ]}
            series={[{ data: uData, type: 'bar' }]}
            width={matches ? 300 : 500}
            height={511}
            borderRadius={matches ? 8 : 15.65}
            bottomAxis={{
              labelStyle: {
                fontSize: 30,
                transform: `translateY(${
                  // Hack that should be added in the lib latter.
                  5 * Math.abs(Math.sin((Math.PI * -90) / 180))
                }px)`,
              },
              tickLabelStyle: {
                angle: -90,
                textAnchor: 'end',
                fontSize: 12,
                overflow: 'visible',
              },
            }}
            colors={['#155127']}
            margin={{
              bottom: 200,
            }}
            sx={{
              overflow: 'visible',
            }}
          />
        </div>
      </section>
    </div>
  );
};

export default SuperAdminAnalyticsView;

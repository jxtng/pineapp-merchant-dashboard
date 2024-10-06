import { dayLabels } from '@/src/hooks/dashboardQueries/dashBoardQueries';
import { useDrawingArea } from '@mui/x-charts';
import { LineChart } from '@mui/x-charts/LineChart';
import Spinner from '../../spinner';

export function GridLinesChart({
  height,
  data,
  activeGraph,
  isLoading,
}: {
  height?: number;
  activeGraph?: string;
  data?: Record<string, any>;
  isLoading?: boolean;
}) {
  const xLabels =
    activeGraph === 'daily'
      ? dayLabels
      : activeGraph === 'weekly'
      ? ['Week 1', 'Week 2', 'Week 3', 'Week 4']
      : [
          new Date(new Date().getFullYear(), 0, 1),
          new Date(new Date().getFullYear(), 1, 1),
          new Date(new Date().getFullYear(), 2, 1),
          new Date(new Date().getFullYear(), 3, 1),
          new Date(new Date().getFullYear(), 4, 1),
          new Date(new Date().getFullYear(), 5, 1),
          new Date(new Date().getFullYear(), 6, 1),
          new Date(new Date().getFullYear(), 7, 1),
          new Date(new Date().getFullYear(), 8, 1),
          new Date(new Date().getFullYear(), 9, 1),
          new Date(new Date().getFullYear(), 10, 1),
          new Date(new Date().getFullYear(), 11, 1),
        ];
  const yLabels = [0, 1, 2, 3, 4, 5];
  const series1 =
    activeGraph === 'daily' && data?.daily?.sales
      ? data?.daily?.sales
      : activeGraph === 'weekly' && data?.weekly?.sales
      ? data?.weekly?.sales
      : activeGraph === 'monthly' && data?.monthly?.sales
      ? data?.monthly?.sales
      : [6, 8.5, 4, 8.5, 7.5, 10, 8, 9.5, 7, 8, 9, 6];
  const series2 =
    activeGraph === 'daily' && data?.daily?.revenue
      ? data?.daily?.revenue
      : activeGraph === 'weekly' && data?.weekly?.revenue
      ? data?.weekly?.revenue
      : activeGraph === 'monthly' && data?.monthly?.revenue
      ? data?.monthly?.revenue
      : [3, 4.5, 2, 3.5, 5.5, 9, 6, 8, 4, 5, 7, 3];

  return isLoading ? (
    <Spinner />
  ) : (
    // <div className="relative bg-gradient-to-r from-[#E70000] via-[#50CD89] to-[#50CD89] p-4 rounded-lg">
    <LineChart
      yAxis={[
        {
          //   position: "right",
          min: 0,
          data: yLabels,
          valueFormatter: (value) => `${value}k`,
        },
      ]}
      slotProps={{ legend: { hidden: true } }}
      xAxis={
        activeGraph === 'daily' || activeGraph === 'weekly'
          ? [{ data: xLabels, scaleType: 'band' }]
          : [
              {
                id: 'Months',
                data: xLabels,
                scaleType: 'time',
                valueFormatter: (date) =>
                  date.toLocaleString('default', { month: 'short' }),
              },
            ]
      }
      series={
        isLoading
          ? []
          : [
              { data: series1, label: 'Sales', color: '#137C43', area: true },
              { data: series2, label: 'Revenue', color: '#756DCB' },
            ]
      }
      height={height ?? 500}
      //   colors="#E70000"
      margin={{ left: 30, right: 30, top: 30, bottom: 50 }}
      grid={{ vertical: false, horizontal: true }}
      sx={{
        '.css-wpoyc1-MuiAreaElement-root': {
          fill: 'url(#paint0_linear_45_2)',
        },
      }}
    >
      <Colorswitch />
    </LineChart>
    // </div>
  );
}
const Colorswitch = () => {
  const { top, height, bottom } = useDrawingArea();
  const svgHeight = top + bottom + height;

  return (
    <>
      <defs>
        <linearGradient
          id="paint0_linear_45_2"
          x1="300.25"
          y1="46.9999"
          x2="300.25"
          y2={`${svgHeight}px`}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.3" stopColor="#50CD89" stopOpacity="0.4" />
          <stop offset="0.9" stopColor="#E70000" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </>
  );
};

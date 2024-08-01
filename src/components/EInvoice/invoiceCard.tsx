import invoiceImg from '@/src/assets/invoice.svg';
import { classNames } from '@/src/utils/function';
import Image from 'next/image';

const InvoiceCard = ({
  role,
  data,
  onClick,
}: {
  role: string;
  data: Record<string, any>;
  onClick?: () => void;
}) => {
  return (
    <div
      onClick={() => (onClick ? onClick() : null)}
      className="min-h-[12.6775rem] rounded-[1.2094rem] overflow-hidden"
    >
      <Image src={invoiceImg} alt="invoice" className="w-full" />
      <div
        className={classNames(
          role === 'super' ? 'bg-[#D0342C]' : 'bg-[#008B4D]',
          'py-[0.6669rem] px-[1.2125rem] text-white tracking-[0.5%] flex flex-col h-full'
        )}
      >
        <span className="font-semibold truncate">
          EF13425698790 - {data?.name}
        </span>
        <span className="text-sm font-medium">C-TTIN - {data?.tin}</span>
        <span className="text-xs">19th June 2024</span>
      </div>
    </div>
  );
};

export default InvoiceCard;

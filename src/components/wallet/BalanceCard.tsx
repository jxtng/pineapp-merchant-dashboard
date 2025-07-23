import { addCommasToNumber, classNames } from '@/src/utils/function';
import blob from '@/src/assets/walletblob.svg';
import Image from 'next/image';
import { ReactNode } from 'react';
const BalanceCard = ({
  bgColor,
  amount,
  extras,
}: {
  bgColor: string;
  amount: number;
  extras?: ReactNode;
}) => {
  return (
    <div
      className={classNames(
        bgColor,
        'relative min-h-48.5 rounded-[1.25rem] flex'
      )}
    >
      <div className="absolute h-full">
        <Image src={blob} alt="wallet" className="h-full w-auto" />
      </div>
      <div className="relative flex flex-col text-white px-7.5 py-6 min-h-full w-full">
        <small className="text-sm">Total Commission Earned</small>
        <span className="text-[1.75rem] font-bold leading-9">
          ₦{addCommasToNumber(amount)}
        </span>
        <div className="mt-auto">{extras}</div>
      </div>
    </div>
  );
};

export default BalanceCard;

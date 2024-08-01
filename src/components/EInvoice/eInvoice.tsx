import { ChairmanStatCard } from '../statCards/card';
import downloadIcon from '@/src/assets/dashboardIcons/download-circle.svg';

const EInvoice = ({ role }: { role: string }) => {
  const stats = [
    {
      amount: 109935.9,
      date: '20 June 2024',
      tag: 'Daily Commissions Remittance',
    },
    {
      amount: 7209935.9,
      date: 'June 17th - June 23rd',
      tag: 'Weekly Commissions Remittance',
    },
    {
      amount: 24209935.9,
      date: 'June 2024',
      tag: 'Monthly Commissions Remittance',
    },
  ];
  return (
    <article>
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 lg:grid-flow-col lg:grid-cols-fr gap-4 flex-wrap">
        {stats.map((stat, i) => (
          <ChairmanStatCard
            // size="md"
            key={i}
            tag={stat.tag}
            currency="₦"
            icon={downloadIcon}
            amount={stat.amount}
            date={stat.date}
          />
        ))}
      </section>
    </article>
  );
};

export default EInvoice;

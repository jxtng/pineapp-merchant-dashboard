import OrderCard from "@/src/components/statCards/orderCard";
import { orderCard } from "@/src/utils/mockdata";

type Props = { status?: string };

function OrderPage({ status }: Props) {
  return (
    <div className="flex flex-col items-start">
      <Header />

      <div className=" flex flex-wrap  items-center lg:items-start justify-between gap-3">
        {orderCard.map((list, index) => (
          <OrderCard status={list.status} key={index} />
        ))}
      </div>
    </div>
  );
}

export default OrderPage;

const Header = () => {
  return (
    <div>
      <div>
        <p>Categories</p>
        <input
          type="search"
          className="h-[20px] w-[60px]  border-none bg-[#FFFFF0]"
        />
      </div>
      <div className="flex flex-x row items-start justify-center">
        <div className="flex flex-row gap-3 items-start">
          <button>All</button>
          <button>In Process</button>
          <button>Completed</button>
          <button>Cancelled</button>
        </div>
      </div>
    </div>
  );
};

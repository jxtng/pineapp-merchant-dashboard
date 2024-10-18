import thumb from '@/src/assets/dashboardIcons/thumb.svg';
import useInventoryQueries from '@/src/hooks/dashboardQueries/inventoryQueries';
import useOrderQueries from '@/src/hooks/dashboardQueries/orderQueries';
import { authAtom } from '@/src/store/authAtoms';
import { sidebarOptionAtom } from '@/src/store/uiAtoms';
import { classNames, formatIsoDate, formattedDate } from '@/src/utils/function';
import { useAtomValue, useSetAtom } from 'jotai';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { FaPen, FaTrash } from 'react-icons/fa';
import ActionsStatusModal from '../modals/ActionStatusModal';
import DeleteModal from '../modals/DeleteModal';
import Spinner from '../spinner';
import { stIcons } from '@/src/assets/icons';
import useUserProfile from '@/src/hooks/dashboardQueries/useSettings';

// "PENDING" | "PAID" | "READY" | "COMPLETED" | "CANCELED";
type OrderItems = {
  item: string;
  qty: number;
  price: string;
};

type OrderCardProps = {
  onSidebarOpen: any;
  status: string;
  customer_name: string;
  items: OrderItems[];
  order_id: string;
  sub_total: string;
  tax: string;
  key: number;
  number: number;
  date: string;
  payment_status: string;
};

const OrderCard = (props: OrderCardProps) => {
  const { deleteOrder } = useOrderQueries();

  return (
    <div className="h-[539px] p-[15px]  w-[300px] md:items-start items-center lg:w-[381px] font-manrope bg-[#008B4D]/[4%] border-[1px] border-[#008B4D] rounded-[10px]">
      <CardHeader
        number={props.number}
        name={props.customer_name}
        status={props.status}
        order_id={props.order_id}
        date={props.date}
      />
      <CardTable
        items={props.items}
        sub_total={props.sub_total}
        tax={props.tax}
      />
      {props?.status?.toLowerCase() !== 'completed' && (
        <div className="flex-grow gap-2 h-[180px] w-full flex flex-row items-center justify-between">
          <button
            onClick={() => deleteOrder.mutate(props.order_id)}
            type="button"
            className="flex gap-2 items-center  border-[1px] border-[#E70000] lg:h-[3.5rem] h-[3rem] px-[30px] w-fit rounded-md"
          >
            <FaTrash className="text-[#E70000]" />
          </button>
          <button
            type="button"
            className="flex gap-2 items-center border-[1px] border-[#F57939] lg:h-[3.5rem] h-[3rem] px-[30px] w-fit rounded-md"
          >
            <FaPen className="text-[#F57939]" />
          </button>
          <button
            disabled={props.payment_status === 'COMPLETED'}
            onClick={() => {
              props.onSidebarOpen(<PayTicket orderItems={props} />, 'Payment');
            }}
            type="button"
            className="flex gap-2 items-center text-green border-[1px] border-green lg:h-[3.5rem] h-[3rem] px-[30px] w-full text-center justify-center rounded-md"
          >
            {props.payment_status === 'COMPLETED' ? 'Paid' : 'Pay Bill'}
          </button>
        </div>
      )}
    </div>
  );
};

export default OrderCard;

const CardHeader: React.FC<{
  status?: string;
  name?: string;
  number: number;
  order_id: string;
  date: string;
}> = ({ status, name, number, order_id, date }) => {
  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-row items start justify-between w-full">
        <div className="flex  gap-2 flex-row items-start flex-1 w-full">
          <div className="lg:w-[60px] h-[40px] w-[40px] lg:h-[60px] items-center justify-center flex  bg-green rounded-[5px]">
            <p className="lg:text-[25px] text-[20px] leading-[30px] lg:leading-[37.5px] text-center text-white font-[500]">
              {number + 1}
            </p>
          </div>
          <div className="flex flex-col">
            <p className="font-[500] text-[16px] leading-[24px] text-[#333333]">
              {name}
            </p>
            <p className="font-[300] text-[12px] text-[#333333] leading-[18px]">
              Order Id {order_id}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end justify-end">
          <div className="flex">
            {' '}
            <button
              onClick={() => {}}
              className={` w-max h-[28px] rounded-[5px] flex items-center justify-center text-center   ${
                status === 'READY'
                  ? 'bg-[#95F699]'
                  : status === 'PENDING'
                  ? 'bg-[#FFEDBE]'
                  : status === 'CANCELED'
                  ? 'bg-[#FFEDBE]'
                  : 'bg-[#B2E8FF]'
              } text-[12px] font-[300] leading-[18px] p-2 whitespace-nowrap text-[#333333]`}
            >
              {status}
            </button>
            <ActionsStatusModal
              order_id={order_id}
              active={true}
              onClick={() => {}}
            />
          </div>

          <div className="flex flex-row items-center justify-center gap-3">
            <div
              className={`rounded-full ${
                status === 'READY'
                  ? 'bg-[#95F699]'
                  : status === 'PENDING'
                  ? 'bg-[#FFEDBE]'
                  : status === 'CANCELED'
                  ? 'bg-[#E70000]'
                  : 'bg-[#B2E8FF]'
              } w-[6px] h-[6px] `}
            />
            <p className="text-[12px] font-[300] leading-[18px] text-[#333333]">
              Ready to serve
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-row my-2 justify-between items-start flex-1 w-full">
        <p className=" text-[14px] leading-[18px] lg:text-[16px] w-full items-start  font-[300] lg:leading-[24px] text-[#333333]">
          {formatIsoDate(date)}
        </p>
      </div>
      <div className="w-full h-[1px] my-2 bg-[#5E5E5E] " />
    </div>
  );
};

const CardTable: React.FC<{
  items?: any[];
  tax: string;
  sub_total: string;
}> = ({ items, tax, sub_total }) => {
  const tableData = [
    {
      column2: 'Scrambled eggs with toast',
      column3: 'Row 1 Col 3',
    },
    { column2: 'Smoked Salmon Bagel', column3: 'Row 2 Col 3' },
    { column2: 'Belgian Wlfles', column3: 'Row 3 Col 3' },
    { column2: 'Classi Lemoniade', column3: 'Row 3 Col 3' },
  ];

  const Thead = ['Qty', 'Items', 'Price'];
  // console.log(items);
  return (
    <div className="flex flex-col w-full">
      <div className="overflow-auto no-scrollbar h-[200px] ">
        <table className="min-w-full ">
          <thead className="bg-gray-50">
            <tr>
              {Thead.map((list, i) => (
                <th
                  key={i}
                  className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {list}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="">
            {items?.map((item, index) => (
              <tr key={index}>
                <td className="px-2 py-2 whitespace-nowrap text-sm text-gray-900">
                  {item.quantity}
                </td>
                <td className="px-2 py-2 whitespace-nowrap text-sm text-gray-900">
                  {item.name}
                </td>
                <td className="px-2 py-2 whitespace-nowrap text-sm text-gray-900">
                  {item.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="w-full h-[1px] my-3 bg-[#5E5E5E] " />
      <div className="flex w-full">
        <p className="text-start w-full flex items-start">C-Tax</p>
        <p className=" text-end flex w-full items-end justify-end">#{tax}</p>
      </div>
      <div className="flex w-full">
        <p className="text-start w-full flex items-start">Total</p>
        <p className=" text-end flex w-full items-end justify-end">
          #{sub_total}
        </p>
      </div>
    </div>
  );
};

// New order Card

export const NewCartegoryCard: React.FC<{
  icon?: string;
  name?: string;
  desc?: string;
  status?: boolean;
  cat_id?: any;
  bg?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  editClick?: () => void;
}> = ({ icon, name, desc, status, editClick, onClick, cat_id, bg }) => {
  const { deleteCategory } = useInventoryQueries();
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const [isOpen, setIsopen] = useState(false);

  return (
    <div
      onClick={onClick}
      className={`min-w-[48%] cursor-pointer md:min-w-[152px] h-[146px] border-[1px]  relative p-2 rounded-[10px] border-[#008B4D] ${
        bg ?? 'transparent'
      }`}
    >
      {cat_id && (
        <div className="flex flex-row top-2 left-1 absolute items-start gap-2">
          <button onClick={editClick}>
            <FaPen className="text-[#333333] h-[22px] w-[22px]" />
          </button>
          <button
            onClick={() => {
              setIsopen(true);
            }}
          >
            <FaTrash className="text-[#E70000] h-[22px] w-[22px]" />
          </button>
        </div>
      )}

      {icon && (
        <Image
          src={icon}
          alt="icon"
          height={44}
          width={44}
          className="absolute rounded-md top-3 right-2"
        />
      )}

      <div className="w-full h-full justify-end flex flex-col items-start">
        <p
          className={`text-[16px] font-[500] leading-[24px] ${
            bg ? 'text-white' : 'text-[#333333]'
          }`}
        >
          {name}
        </p>
        <p
          className={`text-[16px] font-[300]  leading-[24px] ${
            bg ? 'text-white' : 'text-[#333333]'
          }`}
        >
          {desc}
          {status && (
            <span className="ml-4 text-[#E70000] font-[400] text-[8px] leading-[12px]">
              {status}
            </span>
          )}
        </p>
      </div>
      <DeleteModal
        isOpen={isOpen}
        setIsOpen={setIsopen}
        selected={{ name: name }}
        handleClose={() => setIsopen(false)}
        handleDelete={() => deleteCategory.mutate(cat_id)}
        isLoading={deleteCategory?.isPending}
      />
    </div>
  );
};

export const CustomerCartegoryCard: React.FC<{
  decrememt?: React.MouseEventHandler<HTMLButtonElement>;
  increment?: React.MouseEventHandler<HTMLButtonElement>;
  name?: string;
  description?: string;
  value?: number;
}> = ({ name, description, value, decrememt, increment }) => {
  return (
    <div className="min-w-[48%] md:min-w-[152px] justify-between flex flex-col h-[146px] bg-[#008B4D]/[4%] border-[1px]  p-2 rounded-[10px] border-[#F17B3A] ">
      <p className="text-[14px] font-[400]  leading-[21px] text-[#333333]">
        Order - Kitchen
      </p>

      <div className="w-full  flex flex-col items-start">
        <p className="text-[14px] font-[500] leading-[21px] text-[#333333]">
          {name}
        </p>
        <p className="text-[14px] font-[400]  leading-[21px] text-[#333333]">
          {description}
        </p>
      </div>
      <div className="flex w-full gap-3 justify-end items-center">
        <button
          onClick={decrememt}
          className="text-white flex justify-center rounded-full items-center text-center  h-[19px]  bg-black w-[19px]"
        >
          -
        </button>
        {value}
        <button
          onClick={increment}
          className="text-white flex rounded-full justify-center items-center h-[19px] text-center  bg-[#008B4D] w-[19px]"
        >
          +
        </button>
      </div>
    </div>
  );
};

export const OrderTicket: React.FC<{ selectedItems: List[] }> = ({
  selectedItems,
}) => {
  const theader = ['S/N', 'Items', 'QTY(pcs)', 'Price'];
  const auth: any = useAtomValue(authAtom);
  const subtotal = selectedItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  // console.log(selectedItems);

  const tax = subtotal * 0.05;

  const total = subtotal + tax;
  const { createOrder } = useOrderQueries();
  const addOrder = () => {
    const items = selectedItems.map((item) => ({
      name: item.name,
      quantity: item.qty,
      price: item.price,

      product: item?._id,
    }));
    const values = {
      customer_name: auth?.name,
      items: items,
      sub_total: subtotal,
      tax: tax,
      discount: 0,
      tax_percent: 5,
      total: 1,
    };
    try {
      createOrder.mutate(values);
    } catch (error) {}
  };

  return (
    <div className="w-full lg:w-[604px] bg-[#008B4D] font-manrope rounded-[10px] px-2 py-4">
      <div className="text-white gap-2">
        <p className="font-[500] text-[25px] leading-[37px]">
          Table 01 Invoice
        </p>
        <p className="font-[400] text-[16px] leading-[24px]">{auth?.name}</p>
        <p>Invoice ID: {auth.id}</p>
        <p className="font-[400] text-[18px] leading-[24px]">{formattedDate}</p>
      </div>
      <div>
        <div className="w-full">
          <div className="items-start mt-[30px] p-2 flex justify-between">
            <div className="flex flex-row gap-3">
              <p className="text-[#FFFFFF]/60 text-[16px] font-[400] leading-[24px]">
                S/N
              </p>
              <p className="text-[#FFFFFF]/60 text-[16px] font-[400] leading-[24px]">
                Items
              </p>
              <p className="text-[#FFFFFF]/60 text-[16px] font-[400] leading-[24px]">
                QTY(pcs)
              </p>
            </div>
            <div className="flex items-end">
              <p className="text-[#FFFFFF]/60 text-[16px] font-[400] leading-[24px]">
                Price
              </p>
            </div>
          </div>

          <div className="w-full">
            {selectedItems?.map((list, i) => {
              // console.log(list);
              return <ListCard key={i} i={i} list={list} />;
            })}
          </div>
        </div>
        <div className="h-[697px] relative flex-col justify-between px-2 py-3 w-full mt-[15px] bg-white rounded-t-[10px]">
          <div className=" justify-between space-y-4 font-normal text-base w-full items-start">
            <p className=" w-full flex items-start justify-between text-green">
              <p>Sub Total</p> <span>{subtotal}</span>
            </p>
            <p className=" w-full flex items-start justify-between text-green">
              Purchase Tax <span>{tax.toFixed(3)}</span>
            </p>
            <hr className="my-15 border-t-2 border-dashed border-gray-400" />
            <p className=" w-full flex items-start justify-between text-green">
              <p>Total</p> <span>{total}</span>
            </p>
          </div>

          <div className="items-center  absolute bottom-1 justify-center h-auto w-full flex flex-col gap-10">
            <Image src={thumb} alt="thumb" />
            <button
              disabled={createOrder.isPending || selectedItems?.length < 1}
              onClick={addOrder}
              className="px-4 py-3 rounded-md flex items-center  text-white text-center w-[80%] justify-center bg-[#F17B3A]"
            >
              {createOrder.isPending ? <Spinner /> : 'Start Processing Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

type List = {
  _id?: string;
  name: string;
  qty: number;
  price: number;
  product: string;
};

export const ListCard: React.FC<{ i?: number; list: List }> = ({ list, i }) => {
  return (
    <div className="items-start mt-[10px] bg-[white] p-2 rounded-[10px] flex justify-between">
      <div className="flex flex-row gap-3">
        <p className="text-white rounded-full w-8 h-8 justify-center bg-[#008B4D] p-2 text-center flex items-center text-[14px] font-[400] leading-[21px]">
          {i !== undefined ? i + 1 : ''}
        </p>
        <p className="text-[#333333] text-[16px] font-[400] leading-[24px]">
          {list.name}
        </p>
        <p className="text-[#333333] text-[16px] font-[400] leading-[24px]">
          x {list.qty}
        </p>
      </div>
      <div className="flex items-end">
        <p className="text-[#333333] text-[16px] font-[400] leading-[24px]">
          # {list.price}
        </p>
      </div>
    </div>
  );
};
const cardDetails = [
  { name: 'Cash', icon: stIcons['debit']() },
  { name: 'Debit Card', icon: stIcons['cash']() },
  { name: 'Transfer', icon: stIcons['qrCpde']() },
];

export const PayTicket: React.FC<{ orderItems: any }> = ({ orderItems }) => {
  console.log({ orderItems });
  const { user } = useUserProfile();
  const [paymentMethod, setPaymentMethod] = useState('');
  const auth: any = useAtomValue(authAtom);
  console.log({ user, auth });
  const { createOrder, payOrder } = useOrderQueries();
  const setOpensideBar = useSetAtom(sidebarOptionAtom);

  useEffect(() => {
    const loadMonnifySDK = () => {
      const script = document.createElement('script');
      script.src = 'https://sdk.monnify.com/plugin/monnify.js';
      script.async = true;
      script.onload = () => {
        console.log('Monnify SDK loaded');
      };
      document.body.appendChild(script);
    };

    // Call the function to load the script
    loadMonnifySDK();
  }, []);

  const payWithMonnify = (values: any) => {
    if (window.MonnifySDK) {
      window.MonnifySDK.initialize({
        amount: orderItems?.sub_total + orderItems?.tax ?? 0,
        currency: 'NGN',
        reference: orderItems.order_id,
        customerFullName: orderItems?.customer_name,
        customerEmail:
          user?.data?.email ?? `${orderItems.order_id}@merchant.com`,
        apiKey: 'MK_TEST_7WYUDA06P0',
        contractCode: '4935116289',
        paymentDescription: `${
          orderItems?.sub_total + orderItems?.tax
        } paid for order #${orderItems.order_id}`,
        metadata: {
          reference: orderItems.order_id,
          order_id: orderItems.order_id,
          merchant_id: auth?.merchant,
          payment_description: `${
            orderItems?.sub_total + orderItems?.tax
          } paid for order #${orderItems.order_id}`,
        },
        onLoadStart: () => {
          console.log('loading has started');
        },
        onLoadComplete: () => {
          console.log('SDK is UP');
        },
        onComplete: (response: any) => {
          // Handle transaction completion
          console.log('Transaction complete:', response);
          if (response.status === 'SUCCESS') {
            payOrder.mutateAsync(values).then(() => setOpensideBar(false));
          }
        },
        onClose: (data: any) => {
          // Handle modal close
          console.log('Payment modal closed:', data);
        },
      });
    } else {
      console.error('Monnify SDK not loaded');
    }
  };

  const processPayOrder = () => {
    console.log(orderItems);
    const values = {
      transaction_id: orderItems.order_id,
      payment_method: paymentMethod === 'Cash' ? 'CASH' : 'CARD',
    };

    try {
      if (paymentMethod === 'Cash') {
        payOrder.mutateAsync(values).then(() => setOpensideBar(false));
      } else {
        payWithMonnify(values);
      }
    } catch (error) {}
  };
  // console.log("PayTicket component rendered with:", orderItems);

  return (
    <div className="w-full px-3 bg-[#008B4D] font-manrope rounded-[10px] py-4">
      <div className="text-white gap-2">
        <p className="font-[500] text-[25px] leading-[37px]">
          Table 01 Invoice
        </p>
        <p className="font-[400] text-[16px] leading-[24px]">{auth?.name}</p>
        <p>Invoice ID: {auth.id}</p>
        <p className="font-[400] text-[18px] leading-[24px]">{formattedDate}</p>
      </div>
      <div>
        <div className="w-full">
          <div className="items-start mt-[30px] p-2 flex justify-between">
            <div className="flex flex-row gap-3">
              <p className="text-[#FFFFFF]/60 text-[16px] font-[400] leading-[24px]">
                S/N
              </p>
              <p className="text-[#FFFFFF]/60 text-[16px] font-[400] leading-[24px]">
                Items
              </p>
              <p className="text-[#FFFFFF]/60 text-[16px] font-[400] leading-[24px]">
                QTY(pcs)
              </p>
            </div>
            <div className="flex items-end">
              <p className="text-[#FFFFFF]/60 text-[16px] font-[400] leading-[24px]">
                Price
              </p>
            </div>
          </div>

          <div className="w-full">
            {orderItems.items?.map((list: any, i: number) => {
              // console.log(list);
              return <ListCard key={i} i={i} list={list} />;
            })}
          </div>
        </div>
        <div className="h-[697px] relative flex-col justify-between px-2 py-3 w-full mt-[15px] bg-white rounded-t-[10px]">
          <div className=" justify-between space-y-4 font-normal text-base w-full items-start">
            <p className=" w-full flex items-start justify-between text-green">
              <p>Sub Total</p> <span>{orderItems.sub_total}</span>
            </p>
            <p className=" w-full flex items-start justify-between text-green">
              Purchase Tax <span>{orderItems.tax.toFixed(3)}</span>
            </p>
            <hr className="my-15 border-t-2 border-dashed border-gray-400" />
            <p className=" w-full flex items-start justify-between text-green">
              <p>Total</p> <span>{orderItems.sub_total}</span>
            </p>
          </div>

          <div className="items-center  absolute bottom-1 justify-center h-auto w-full flex flex-col gap-10">
            <div className="grid grid-cols-3 gap-4 w-[80%] mx-auto">
              {cardDetails.map((item, i) => (
                <div
                  className="group"
                  key={i}
                  onClick={() => setPaymentMethod(item.name)}
                >
                  <div
                    className={classNames(
                      item.name === paymentMethod
                        ? 'text-green border-green'
                        : 'text-[#5E5E5E]',
                      'rounded-[8px] border-[1px] border-[#D9D9D9] group-hover:border-green group-hover:text-green h-16 lg:h-[6.27rem] grid place-items-center'
                    )}
                  >
                    {item.icon}
                  </div>
                  <p
                    className={classNames(
                      item.name === paymentMethod ? 'text-green font-bold' : '',
                      'text-center group-hover:text-green group-hover:font-bold'
                    )}
                  >
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
            <button
              disabled={!paymentMethod}
              onClick={processPayOrder}
              className="px-4 py-3 rounded-md flex items-center  text-white text-center w-[80%] justify-center bg-[#F17B3A]"
            >
              Process Transaction
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

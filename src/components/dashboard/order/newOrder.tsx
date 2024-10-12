'use client';
import { OrderLayout } from '@/src/components/layouts/orderLatout';
import {
  CustomerCartegoryCard,
  NewCartegoryCard,
  OrderTicket,
} from '@/src/components/statCards/orderCard';
import useProductQuesries from '@/src/hooks/dashboardQueries/productQueries';
import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';
import Modal from '../../modals/modal';

type Props = {};
const BarcodeScanner = dynamic(
  () => import('@/src/components/BarcodeScanner'),
  {
    ssr: false,
  }
);
function NewOrder({}: Props) {
  const scannerRef = useRef<{ stopCamera: () => void }>(null);
  const [filterOption, setFilterOption] = useState('All');
  const { singleMerchantProduct } = useProductQuesries();
  const [openScanner, setOpenScanner] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const orderChoices = [
    'All',
    'Appetizer & Starter',
    'Main Course',
    'Side Dishes',
    'Desert',
    'Drinks',
    'Beverages',
  ];

  console.log(selectedItems);
  const handleItemClick = (item: Item) => {
    setSelectedItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.name === item.name);

      if (existingItem) {
        return prevItems.map((i) =>
          i.name === item.name
            ? { ...i, qty: i.qty + 1, price: i.price + item.price }
            : i
        );
      } else {
        // Add _id to the item
        return [
          ...prevItems,
          {
            ...item,
            qty: 1,
            price: item.price,
            product: item._id,
          },
        ];
      }
    });
  };

  const handleItemDecrement = (item: Item) => {
    setSelectedItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.name === item.name);

      if (existingItem && existingItem.qty > 1) {
        return prevItems.map((i) =>
          i.name === item.name
            ? { ...i, qty: i.qty - 1, price: i.price - item.price }
            : i
        );
      } else if (existingItem && existingItem.qty === 1) {
        return prevItems.filter((i) => i.name !== item.name);
      } else {
        return prevItems;
      }
    });
  };
  const handleModalClose = () => {
    setOpenScanner(false);
    if (scannerRef.current) {
      scannerRef.current.stopCamera(); // Stop the camera when the modal is closed
    }
  };
  const { allProducts } = useProductQuesries();
  const handleScan = (item: string) => {
    handleModalClose();
    singleMerchantProduct
      .mutateAsync('66f94dea42378f73cb278769')
      .then((item) => handleItemClick(item.product))
      .catch((err) => console.log(err));
  };

  return (
    <div>
      <OrderLayout
        newOrder={false}
        filterOption={filterOption}
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        headerLink={orderChoices}
        setOpen={() => setOpenScanner(true)}
      >
        <div className="flex w-full lg:flex-row gap-y-4 flex-col">
          <div className="w-full  ">
            <div className="w-full gap-3 flex  flex-wrap items-start ">
              {allProducts?.data?.products.map((items: any, i: number) => (
                <NewCartegoryCard
                  key={i}
                  icon={items.image}
                  desc={items.description}
                  name={items.name}
                  status={items.status}
                  onClick={() => handleItemClick(items)}
                />
              ))}
            </div>
            <div className="mt-[50px]">
              <p className="font-[500] my-4 text-[25px] leading-[37.5px] text-[#333333]">
                Place Order for Customer
              </p>
              <div className="flex flex-wrap gap-3 items-start">
                {allProducts?.data?.products.map((items: any, i: number) => (
                  <CustomerCartegoryCard
                    key={i}
                    decrememt={() => handleItemDecrement(items)}
                    increment={() => handleItemClick(items)}
                    {...items}
                  />
                ))}
              </div>
            </div>
          </div>

          <OrderTicket selectedItems={selectedItems} />
        </div>
      </OrderLayout>
      <Modal isOpen={openScanner} onClose={handleModalClose}>
        <BarcodeScanner ref={scannerRef} onScan={handleScan} />
      </Modal>
    </div>
  );
}

export default NewOrder;
type SelectedItem = {
  name: string;
  qty: number;
  product: string;
  price: number;
};
interface Item {
  icon: string;
  name: string;
  desc: string;
  status: boolean;
  qty: number;
  _id: string;
  price: number;
}

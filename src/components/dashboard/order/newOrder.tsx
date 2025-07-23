"use client";
import { OrderLayout } from "@/src/components/layouts/orderLayout";
import {
  CustomerCategoryCard,
  OrderTicket,
} from "@/src/components/statCards/orderCard";
import {
  useProductCategories,
  useProducts,
} from "@/src/hooks/dashboardQueries/productQueries";
import { useState } from "react";
import Empty from "../../Empty";

type Props = {};

function NewOrder({}: Props) {
  const [filterOption, setFilterOption] = useState("All");
  const productCategories = useProductCategories();
  const allProducts = useProducts();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);

  // Filter products based on search and category
  const filteredProducts = allProducts?.data?.products?.filter(
    (product: any) => {
      const matchesCategory =
        filterOption === "All" ||
        product.category.some((cat: any) => cat.name === filterOption);

      const matchesSearch =
        searchKeyword === "" ||
        product.name.toLowerCase().includes(searchKeyword.toLowerCase());

      return matchesCategory && matchesSearch;
    }
  );

  const categoryChoices = [
    "All",
    ...(productCategories?.data?.categories?.map((cat: any) => cat.name) || []),
  ];

  const getEmptyStateMessage = () => {
    if (searchKeyword && (!filteredProducts || filteredProducts.length === 0)) {
      return {
        title: "No matching products found",
        description: `No products found matching '${searchKeyword}'${
          filterOption !== "All" ? " in " + filterOption + " category" : ""
        }`,
      };
    }
    if (
      filterOption !== "All" &&
      (!filteredProducts || filteredProducts.length === 0)
    ) {
      return {
        title: `No products in ${filterOption}`,
        description: `There are no products available in the ${filterOption} category`,
      };
    }
    return {
      title: "No products found",
      description: "There are no products available at the moment.",
    };
  };

  const handleItemClick = (item: Item) => {
    setSelectedItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.name === item.name);

      if (existingItem) {
        return prevItems.map((i) =>
          i.name === item.name
            ? {
                ...i,
                quantity: i.quantity + 1,
                price: item.price * (i.quantity + 1),
              }
            : i
        );
      } else {
        return [
          ...prevItems,
          {
            ...item,
            quantity: 1,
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

      if (existingItem && existingItem.quantity > 1) {
        return prevItems.map((i) =>
          i.name === item.name
            ? {
                ...i,
                quantity: i.quantity - 1,
                price: item.price * (i.quantity - 1),
              }
            : i
        );
      } else if (existingItem && existingItem.quantity === 1) {
        return prevItems.filter((i) => i.name !== item.name);
      } else {
        return prevItems;
      }
    });
  };

  return (
    <div>
      <OrderLayout
        newOrder={false}
        filterOption={filterOption}
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        headerLink={categoryChoices}
      >
        <div className="flex w-full lg:flex-row gap-4 flex-col">
          <div className="w-full">
            <p className="font-medium mb-4 text-[25px] leading-[37.5px] text-neutral-800">
              Place Order for Customer
            </p>
            {!filteredProducts || filteredProducts.length === 0 ? (
              <Empty {...getEmptyStateMessage()} />
            ) : (
              <div className="flex flex-wrap gap-3 items-start">
                {filteredProducts?.map((items: any, i: number) => {
                  const selectedItem = selectedItems.find(
                    (si) => si.name === items.name
                  );
                  return (
                    <CustomerCategoryCard
                      key={i}
                      decrement={() => handleItemDecrement(items)}
                      increment={() => handleItemClick(items)}
                      value={selectedItem?.quantity || 0}
                      {...items}
                    />
                  );
                })}
              </div>
            )}
          </div>

          <OrderTicket selectedItems={selectedItems} />
        </div>
      </OrderLayout>
    </div>
  );
}

export default NewOrder;

type SelectedItem = {
  name: string;
  quantity: number;
  product: string;
  price: number;
};

interface Item {
  icon: string;
  name: string;
  desc: string;
  status: boolean;
  quantity: number;
  _id: string;
  price: number;
}

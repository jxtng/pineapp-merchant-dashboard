"use client";
import { OrderLayout } from "@/src/components/layouts/orderLayout";
import OrderCard from "@/src/components/statCards/orderCard";
import useOrderQueries from "@/src/hooks/dashboardQueries/orderQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useAtom } from "jotai";
import { isEmpty } from "lodash";
import { ReactNode, useMemo, useState } from "react";
import Empty from "../../Empty";
import SidebarOptions from "../../layouts/sidebarOptions";
import Spinner from "../../spinner";
import Modal, { useModal } from "../../modals/modal";
import OrderTable from "./orderTable";
import OrderDetails from "./orderDetails";
import { PaymentConfirmationModal } from "@/src/components/modals/PaymentConfirmationModal";
import ViewModeSwitch from "../../table/ViewModeSwitch";
import { usePayment } from "@/src/hooks/usePayment";
import { usePaystackPopup } from "@/src/hooks/usePaystackPopup";
import { toast } from "react-hot-toast";
import {
  mapToDisplayStatus,
  getDisplayStatuses,
} from "@/src/utils/orderStatusMapper";

function Order() {
  const [filterOption, setFilterOption] = useState("ALL");
  const [page, setPage] = useState(0);
  const { allOrders } = useOrderQueries(page);
  const orders = allOrders?.data?.orders;
  const totalOrders = allOrders?.data?.meta?.total || 0;
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const { isOpen, openModal, closeModal } = useModal();
  const [showPaymentConfirm, setShowPaymentConfirm] = useState(false);
  const [orderToPayFor, setOrderToPayFor] = useState<any>(null);
  const payment = usePayment();
  const paystackPopup = usePaystackPopup();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [deliveryTypeFilter, setDeliveryTypeFilter] = useState("ALL");
  // Calculate order counts per category using display statuses
  const orderCounts = useMemo(() => {
    if (!orders) return {};
    return orders.reduce((acc: { [key: string]: number }, order: any) => {
      const displayStatus = mapToDisplayStatus(order.status);
      acc[displayStatus] = (acc[displayStatus] || 0) + 1;
      acc["ALL"] = (acc["ALL"] || 0) + 1;
      return acc;
    }, {});
  }, [orders]);
  const filteredOrderCards = orders?.filter((list: any) => {
    const displayStatus = mapToDisplayStatus(list?.status);
    const matchesStatus =
      filterOption === "ALL" ||
      filterOption === "" ||
      displayStatus === filterOption;
    const matchesSearch =
      searchKeyword === "" ||
      list?.customer_name
        ?.toLowerCase?.()
        .includes(searchKeyword.toLowerCase()) ||
      list?._id?.toLowerCase?.().includes(searchKeyword.toLowerCase()) ||
      (Array.isArray(list?.items) &&
        list.items.some((item: any) =>
          item?.name?.toLowerCase?.().includes(searchKeyword.toLowerCase())
        ));
    const matchesDeliveryType =
      deliveryTypeFilter === "ALL" ||
      (deliveryTypeFilter === "3rd Party" &&
        list?.is_3rd_party_delivery === true) ||
      (deliveryTypeFilter === "In-House Request" &&
        list?.is_3rd_party_delivery !== true);

    return matchesStatus && matchesSearch && matchesDeliveryType;
  });
  const orderChoices = ["ALL", ...getDisplayStatuses()];

  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [sidebarChildren, setSidebarChildren] = useState<ReactNode>(null);
  const [sidebarTitle, setSidebarTitle] = useState("");
  const handleSidebarOpen = (children: ReactNode, title: string) => {
    setSidebarChildren(children);
    setSidebarTitle(title);
    setOpensideBar(true);
  };

  const handleViewOrderDetails = (order: any) => {
    if (viewMode === "table") {
      setSelectedOrder(order);
      openModal();
    }
  };

  const handlePaymentClick = (order: any) => {
    setOrderToPayFor(order);
    setShowPaymentConfirm(true);
  };

  const confirmPayment = () => {
    if (!orderToPayFor) return;

    const total = orderToPayFor.sub_total + orderToPayFor.tax;

    payment.mutate(
      {
        amount: total,
        type: "ORDER",
        order_id: orderToPayFor._id,
      },
      {
        onSuccess: (response) => {
          setShowPaymentConfirm(false);
          const accessCode = response?.paymentInfo?.data?.access_code;
          if (accessCode) {
            paystackPopup(accessCode, {
              onSuccess: () => {
                // Handle success
              },
              onCancel: () => {
                // Handle cancel
              },
            });
          } else {
            toast.success("Payment initiated successfully");
          }
        },
        onError: (error) => {
          toast.error(error?.message || "Payment failed");
        },
      }
    );
  };
  const getEmptyStateMessage = () => {
    if (searchKeyword) {
      const filters = [];
      if (filterOption !== "ALL")
        filters.push(`${filterOption.toLowerCase()} status`);
      if (deliveryTypeFilter !== "ALL")
        filters.push(`${deliveryTypeFilter.toLowerCase()} delivery`);

      const filterText =
        filters.length > 0 ? ` with ${filters.join(" and ")}` : "";
      return {
        title: "No matching orders found",
        description: `No orders found matching '${searchKeyword}'${filterText}`,
      };
    }
    if (filterOption !== "ALL" || deliveryTypeFilter !== "ALL") {
      const filters = [];
      if (filterOption !== "ALL")
        filters.push(`${filterOption.toLowerCase()} status`);
      if (deliveryTypeFilter !== "ALL")
        filters.push(`${deliveryTypeFilter.toLowerCase()} delivery`);

      return {
        title: `No orders found`,
        description: `There are no orders with ${filters.join(" and ")}`,
      };
    }
    return {
      title: "No orders found",
      description: "There are no orders to display at the moment.",
    };
  };

  return (
    <div className="flex flex-col items-start">
      {" "}
      <OrderLayout
        newOrder={true}
        headerLink={orderChoices}
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        filterOption={filterOption}
        orderCounts={orderCounts}
        totalOrders={totalOrders}
        page={page}
        setPage={setPage}
        deliveryTypeFilter={deliveryTypeFilter}
        setDeliveryTypeFilter={setDeliveryTypeFilter}
      >
        <div className="flex justify-end mb-4">
          <ViewModeSwitch
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onClear={() => setSelectedOrder(null)}
          />
        </div>

        {allOrders.isLoading ? (
          <div className="my-4 w-full grid place-items-center">
            <Spinner />
          </div>
        ) : isEmpty(orders) || !filteredOrderCards?.length ? (
          <div className="w-full relative mx-auto mt-10">
            <Empty {...getEmptyStateMessage()} />
          </div>
        ) : viewMode === "card" ? (
          <div className="flex flex-wrap w-full gap-8">
            {filteredOrderCards?.map((list: any, index: number) => (
              <OrderCard
                {...list}
                order_id={list._id}
                key={index}
                number={index}
                onSidebarOpen={handleSidebarOpen}
              />
            ))}
          </div>
        ) : (
          <OrderTable
            orders={filteredOrderCards}
            onRowClick={handleViewOrderDetails}
            onPaymentClick={handlePaymentClick}
          />
        )}
      </OrderLayout>
      <SidebarOptions>{sidebarChildren}</SidebarOptions>
      <Modal isOpen={isOpen} onClose={closeModal}>
        {selectedOrder && <OrderDetails order={selectedOrder} />}
      </Modal>
      <PaymentConfirmationModal
        isOpen={showPaymentConfirm}
        onClose={() => setShowPaymentConfirm(false)}
        onConfirm={confirmPayment}
        amount={orderToPayFor ? orderToPayFor.sub_total + orderToPayFor.tax : 0}
        loading={payment.isPending}
      />
    </div>
  );
}

export default Order;

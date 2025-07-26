"use client";
import { PrimaryInput } from "../inputs/input";
import useOrderQueries from "@/hooks/dashboardQueries/orderQueries";
import { authAtom } from "@/store/authAtoms";
import { sidebarOptionAtom } from "@/store/uiAtoms";
import {
  classNames,
  cn,
  formatIsoDate,
  formattedDate,
  notify,
} from "@/lib/utils";
import { useAtomValue, useSetAtom } from "jotai";
import Image from "next/image";
import React, { useState } from "react";
import { FaEdit, FaPen } from "react-icons/fa";
import ActionsStatusModal from "../modals/ActionStatusModal";
import DeleteModal from "../modals/DeleteModal";
import LegacySpinner from "../spinner";
import { HiTrash } from "react-icons/hi2";
import { PrimaryButton } from "../button/button";
import Modal, { useModal } from "../modals/modal";
import { usePayment } from "@/hooks/usePayment";
import { toast } from "react-hot-toast";
import { PaymentConfirmationModal } from "../modals/PaymentConfirmationModal";
import { FaClipboardList } from "react-icons/fa";
import { FaEllipsisVertical, FaTrash, FaTruckMoving } from "react-icons/fa6";
import { TbTruckDelivery } from "react-icons/tb";
import { FiInfo } from "react-icons/fi";
import { Tooltip } from "@mui/material";
import {
  mapToDisplayStatus,
  getDisplayStatusColor,
  getDisplayStatusLabel,
} from "@/lib/orderStatusMapper";
import { Order } from "@/api/types";
import DeliveryDetailsForm from "../dashboard/order/DeliveryDetailsForm";
import { useFormik } from "formik";
import { NewOrderTicket, newOrderTicketSchema } from "@/lib/schemas";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

const OrderCard: React.FC<{
  order: Order;
  onSidebarOpen: Function;
  number: number;
}> = ({ number, order, onSidebarOpen }) => {
  const { deleteOrder } = useOrderQueries();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);
  const [showPaymentConfirm, setShowPaymentConfirm] = useState(false);
  const payment = usePayment();

  const handlePayment = () => {
    setShowPaymentConfirm(true);
  };

  const confirmPayment = () => {
    const total = order.sub_total + order.tax;
    payment.mutate({
      amount: total,
      type: "ORDER",
      order_id: order._id,
    });
  };

  return (
    <div className="flex h-full w-full max-w-[381px] flex-col justify-between gap-4 rounded-lg border border-primary bg-primary/4 p-4">
      <CardHeader
        number={number}
        name={order.customer_name}
        status={order.status}
        order_id={order._id}
        date={order.date}
      />
      <CardTable {...order} />

      {(order.customer_notes ||
        order.internal_notes ||
        order.is_takeout ||
        order.is_3rd_party_delivery) && (
        <button
          type="button"
          onClick={() => setShowInstructions(true)}
          className="mt-4 flex w-full items-center justify-center gap-2 text-primary transition-colors hover:text-[#006B3D]"
        >
          <FaClipboardList size={16} />
          <span className="text-sm font-medium">Read Order Instructions</span>
        </button>
      )}

      <div className="flex items-center gap-3">
        <button
          title="Delete Order"
          onClick={() => setIsDeleteModalOpen(true)}
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-md border border-red-500 transition-colors hover:bg-red-50"
        >
          <HiTrash className="size-5 text-red-500" />
        </button>
        <PrimaryButton
          disabled={
            order.payment_status === "COMPLETED" || order.status === "CANCELED"
          }
          onClick={handlePayment}
          type="button"
          variant={
            order.payment_status === "COMPLETED" || order.status === "CANCELED"
              ? "transparent"
              : "mid-green"
          }
        >
          {order.payment_status === "COMPLETED"
            ? "Payment Confirmed"
            : order.status === "CANCELED"
              ? "Order Cancelled"
              : "Make Payment"}
        </PrimaryButton>
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        className="max-w-lg"
      >
        <DeleteModal
          isOpen={isDeleteModalOpen}
          setIsOpen={setIsDeleteModalOpen}
          selected={{ name: `Order #${order._id}` }}
          handleClose={() => setIsDeleteModalOpen(false)}
          handleDelete={() => deleteOrder.mutate(order._id)}
          isLoading={deleteOrder.isPending}
        />
      </Modal>

      <Modal
        isOpen={showInstructions}
        onClose={() => setShowInstructions(false)}
        className="max-w-lg"
      >
        <h3 className="mb-4 text-lg font-semibold">Order Instructions</h3>
        <div className="space-y-4">
          {order.is_takeout && (
            <div className="flex items-center gap-2 text-primary">
              <FaTruckMoving size={16} />
              <span className="text-sm font-medium">Takeout Order</span>
            </div>
          )}
          {order.is_3rd_party_delivery && (
            <div className="flex items-center gap-2 text-primary">
              <TbTruckDelivery className="text-lg" />
              <span className="text-sm font-medium">3rd Party Delivery</span>
            </div>
          )}
          {order.customer_notes && (
            <div>
              <h4 className="mb-1 text-sm font-medium text-gray-600">
                Customer Notes
              </h4>
              <p className="rounded bg-gray-50 p-3 text-sm text-gray-700">
                {order.customer_notes}
              </p>
            </div>
          )}
          {order.internal_notes && (
            <div>
              <h4 className="mb-1 text-sm font-medium text-gray-600">
                Internal Notes
              </h4>
              <p className="rounded bg-gray-50 p-3 text-sm text-gray-700">
                {order.internal_notes}
              </p>
            </div>
          )}
        </div>
        <div className="mt-6 flex justify-end">
          <button
            onClick={() => setShowInstructions(false)}
            className="font-medium text-primary hover:text-[#006B3D]"
          >
            Close
          </button>
        </div>
      </Modal>

      <PaymentConfirmationModal
        isOpen={showPaymentConfirm}
        onClose={() => setShowPaymentConfirm(false)}
        onConfirm={confirmPayment}
        amount={order.sub_total + order.tax}
        loading={payment.isPending}
      />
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
  customer_name?: string;
}> = ({ status, name, number, order_id, date, customer_name }) => {
  // Convert backend status to display status for consistent UI
  const displayStatus = mapToDisplayStatus(status);
  const statusColor = getDisplayStatusColor(displayStatus);
  const statusLabel = getDisplayStatusLabel(displayStatus);

  return (
    <div className="flex w-full flex-col">
      <div className="items start flex w-full flex-row justify-between">
        <div className="flex w-full flex-1 flex-row items-start gap-2">
          <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[5px] bg-primary lg:h-[55px] lg:w-[55px]">
            <p className="text-center text-xl font-medium text-white lg:text-2xl">
              {number + 1}.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-[16px] leading-[24px] font-medium text-neutral-800 capitalize">
              {(name?.toLowerCase() || customer_name?.toLowerCase()) ??
                "No name provided"}
            </p>
            <p className="text-[12px] leading-[18px] font-light text-neutral-800">
              ID: {order_id ?? "No ID"}
            </p>
          </div>
        </div>{" "}
        <div className="flex flex-col items-end gap-3">
          <div className="flex items-center gap-2">
            <div
              className={`rounded-md px-2 py-1.5 text-sm font-medium ${statusColor}`}
            >
              {statusLabel}
            </div>
            <ActionsStatusModal
              order_id={order_id}
              active={true}
              currentStatus={status}
              onClick={() => {}}
            />
          </div>
        </div>
      </div>
      <div className="my-2 flex w-full flex-1 flex-row items-start justify-between">
        <p className="w-full items-start text-[14px] leading-[18px] font-light text-neutral-800 lg:text-[16px] lg:leading-[24px]">
          {formatIsoDate(date)}
        </p>
      </div>
      <div className="my-2 h-px w-full bg-[#5E5E5E]" />
    </div>
  );
};

const CardTable: React.FC<Order> = (order) => {
  const Thead = ["Qty", "Items", "Price"];
  const subtotalNum = order.sub_total;
  const taxNum = order.tax;
  const totalNum = order.total;
  const serviceFee = order.service_fee;

  return (
    <div className="flex w-full flex-col">
      <div className="no-scrollbar h-[200px] overflow-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              {Thead.map((list, i) => (
                <th
                  key={i}
                  className="px-2 py-2 text-left text-xs font-medium tracking-wider text-gray-500 uppercase"
                >
                  {list}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="">
            {order.items?.map((item, index) => (
              <tr key={index}>
                <td className="px-2 py-2 text-sm whitespace-nowrap text-gray-900">
                  {item.quantity}
                </td>
                <td className="px-2 py-2 text-sm whitespace-nowrap text-gray-900">
                  {item.name}
                </td>
                <td className="px-2 py-2 text-sm whitespace-nowrap text-gray-900">
                  {item.price}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <hr className="my-4 w-full border-neutral-400" />
      <div className="space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-neutral-600">Tax</span>
          <span className="text-neutral-800">₦{taxNum.toLocaleString()}</span>
        </div>
        {serviceFee > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-neutral-600">Service Fee</span>
            <span className="text-neutral-800">
              ₦{serviceFee.toLocaleString()}
            </span>
          </div>
        )}
        {order.third_party_delivery_fee > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-neutral-600">3rd Party Delivery Fee</span>
            <span className="text-neutral-800">
              ₦{order.third_party_delivery_fee.toLocaleString()}
            </span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="text-neutral-600">Sub Total</span>
          <span className="text-neutral-800">
            ₦{subtotalNum.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center justify-between pt-2 text-base font-semibold">
          <span>Total</span>
          <span>₦{totalNum.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export const CustomerCategoryCard: React.FC<{
  decrement?: React.MouseEventHandler<HTMLButtonElement>;
  increment?: React.MouseEventHandler<HTMLButtonElement>;
  name?: string;
  description?: string;
  inventory?: number;
  price?: number;
  image?: string;
  value?: number;
  unit_of_measure?: string;
}> = ({
  name,
  description,
  value,
  decrement,
  increment,
  inventory,
  price,
  image,
  unit_of_measure,
}) => {
  const isOutOfStock = !inventory || inventory <= 0;
  const hasReachedMaxStock = value === inventory;

  return (
    <div
      className={classNames(
        "relative flex min-h-[200px] w-full max-w-[225px] flex-col justify-between gap-4 rounded-[10px] border bg-primary/4 p-2",
        isOutOfStock ? "border-red-500 opacity-50" : "border-primary",
      )}
    >
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          {image && (
            <div className="relative h-12 w-12 overflow-hidden rounded-full">
              <Image
                src={image}
                alt={name || "Product image"}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
          )}
          <div className="flex-1">
            <p className="text-base leading-[21px] font-semibold text-neutral-800">
              {name}
            </p>
          </div>
        </div>
        <p className="text-sm leading-[21px] font-normal text-neutral-800">
          {description}
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-[16px] font-medium text-primary">
          ₦{price?.toFixed(2)}
        </p>
        <p className="text-[14px] text-gray-600">
          Stock: {inventory} {unit_of_measure && `(${unit_of_measure})`}
        </p>
        <div className="flex w-full items-center justify-end gap-3">
          <button
            type="button"
            onClick={decrement}
            disabled={isOutOfStock || !value}
            className={`flex h-[19px] w-[19px] items-center justify-center rounded-full text-center text-white ${
              isOutOfStock || !value
                ? "cursor-not-allowed bg-gray-400"
                : "bg-neutral-800"
            }`}
          >
            -
          </button>
          {value || 0}
          <button
            type="button"
            onClick={increment}
            disabled={isOutOfStock || hasReachedMaxStock}
            className={`flex h-[19px] w-[19px] items-center justify-center rounded-full text-center text-white ${
              isOutOfStock || hasReachedMaxStock
                ? "cursor-not-allowed bg-gray-400"
                : "bg-primary"
            }`}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

type List = {
  _id?: string;
  name: string;
  quantity: number;
  price: number;
  product: string;
};

export const OrderTicket: React.FC<{ selectedItems: List[] }> = ({
  selectedItems,
}) => {
  const { createOrder } = useOrderQueries();
  const form = useFormik<NewOrderTicket>({
    initialValues: {
      customerName: "",
      tableId: "",
      customerNotes: "",
      internalNotes: "",
      deliveryMode: "takeout",
    },
    onSubmit: (values) => {
      console.log(values);
    },
  });

  const subtotal = selectedItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="w-full rounded-[10px] bg-primary px-4 py-4 lg:w-[604px]">
      <div className="grid gap-2 text-white">
        <p className="text-2xl font-medium">Order Ticket</p>
      </div>
      <div>
        <div className="w-full">
          <div className="mt-[30px] flex items-start justify-between p-2">
            <div className="flex flex-row gap-3">
              <p className="leading-[24px] font-normal text-white/60">S/N</p>
              <p className="leading-[24px] font-normal text-white/60">Items</p>
              <p className="leading-[24px] font-normal text-white/60">
                QTY (pcs)
              </p>
            </div>
            <div className="flex items-end">
              <p className="leading-[24px] font-normal text-white/60">Price</p>
            </div>
          </div>

          <div className="w-full">
            {selectedItems?.length > 0 ? (
              selectedItems?.map((list, i) => {
                return <ListCard key={i} i={i} list={list} />;
              })
            ) : (
              <div className="flex flex-col items-center justify-center rounded-[10px] bg-white px-4 py-8">
                <p className="text-center text-base text-gray-500">
                  No items selected
                </p>
                <p className="mt-2 text-center text-sm text-gray-400">
                  Select items to add to your order
                </p>
              </div>
            )}
          </div>
        </div>
        <form
          className="mt-[15px] flex h-[697px] w-full flex-col justify-between overflow-y-auto rounded-[10px] bg-white px-2 py-3"
          onSubmit={form.handleSubmit}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Subtotal</span>
            <span className="font-medium">₦{subtotal.toLocaleString()}</span>
          </div>
          <div className="mb-2 flex items-center justify-between border-y py-2">
            <div className="flex items-center gap-2">
              <span className="font-medium">Total</span>
              <Tooltip
                title="Tax and service fee will be added when processing payment"
                arrow
                placement="top"
              >
                <span className="cursor-help">
                  <FiInfo className="text-gray-400 hover:text-gray-600" />
                </span>
              </Tooltip>
            </div>
            <span className="font-semibold">₦{subtotal.toLocaleString()}</span>
          </div>

          <div className="mt-auto flex h-auto w-[96%] flex-col justify-center gap-5">
            <PrimaryInput
              type="text"
              name="customerName"
              placeholder="Enter Customer Name"
              value={form.values.customerName}
              onChange={form.handleChange}
              error={form.errors.customerName}
            />

            <PrimaryInput
              type="text"
              name="tableId"
              placeholder="Enter Table ID (If any)"
              value={form.values.tableId}
              onChange={form.handleChange}
              error={form.errors.tableId}
            />

            <PrimaryInput
              type="textarea"
              name="customerNotes"
              placeholder="Customer Notes (Optional)"
              value={form.values.customerNotes}
              onChange={form.handleChange}
              error={form.errors.customerNotes}
            />

            <PrimaryInput
              type="textarea"
              name="internalNotes"
              placeholder="Internal Notes (Optional)"
              value={form.values.internalNotes}
              onChange={form.handleChange}
              error={form.errors.internalNotes}
            />

            <div className="w-full">
              <div className="flex items-center justify-between gap-2 text-primary">
                <label className="flex cursor-pointer items-center gap-1">
                  <input
                    type="radio"
                    name="deliveryMode"
                    value="takeout"
                    checked={form.values.deliveryMode === "takeout"}
                    onChange={form.handleChange}
                    className="size-4 accent-primary"
                  />
                  Takeout Order
                </label>
                <label className="flex cursor-pointer items-center gap-1">
                  <input
                    type="radio"
                    name="deliveryMode"
                    value="thirdParty"
                    checked={form.values.deliveryMode === "thirdParty"}
                    onChange={form.handleChange}
                    className="size-4 accent-primary"
                  />
                  3rd Party Delivery
                </label>
              </div>
              <p className="text-red-500">{form.errors.deliveryMode}</p>
            </div>

            {form.values.deliveryMode === "thirdParty" && (
              <DeliveryDetailsForm form={form} />
            )}

            <PrimaryButton
              type="submit"
              disabled={createOrder.isPending || selectedItems?.length < 1}
            >
              {createOrder.isPending ? (
                <LegacySpinner />
              ) : (
                "Start Processing Order"
              )}
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export const ListCard: React.FC<{ i?: number; list: List }> = ({ list, i }) => {
  return (
    <div className="mt-[10px] flex items-center justify-between rounded-[10px] bg-[white] p-2">
      <div className="flex flex-row items-center gap-3">
        <p className="flex h-8 w-8 items-center justify-center rounded-full bg-primary p-2 text-center text-[14px] leading-[21px] font-normal text-white">
          {i !== undefined ? i + 1 : ""}
        </p>
        <p className="text-[16px] leading-[24px] font-normal text-neutral-800">
          {list.name}
        </p>
        {list.quantity && list.quantity > 0 && list.quantity !== undefined && (
          <p className="text-[16px] leading-[24px] font-normal text-neutral-800">
            x {list.quantity}
          </p>
        )}
      </div>
      <div className="flex items-end">
        <p className="text-[16px] leading-[24px] font-normal text-neutral-800">
          ₦{list.price.toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export const PayTicket: React.FC<{ orderItems: any }> = ({ orderItems }) => {
  const setOpenSidebar = useSetAtom(sidebarOptionAtom);
  const payment = usePayment();
  const { isOpen, openModal, closeModal } = useModal();
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handlePayment = () => {
    setShowConfirmModal(true);
  };

  const total = orderItems.sub_total + orderItems.tax;

  const confirmPayment = () => {
    payment.mutate(
      {
        amount: total,
        type: "ORDER",
        order_id: orderItems.order_id || orderItems._id,
      },
      {
        onError: (error: any) => {
          openModal();
        },
      },
    );
  };

  return (
    <>
      <div className="w-full rounded-[10px] bg-primary px-3 py-4">
        <div className="grid gap-4 text-white">
          <p className="text-[25px] leading-[37px] font-medium">Invoice</p>
          <p className="text-[16px] leading-[24px] font-normal capitalize">
            {(orderItems.name || orderItems.customer_name) ??
              "No name provided"}
          </p>
          <p>
            Invoice ID:{" "}
            <div className="font-bold">
              {(orderItems.order_id || orderItems._id) ?? "No ID"}
            </div>
          </p>
          <p className="text-[18px] leading-[24px] font-normal">
            {formattedDate}
          </p>
        </div>
        <div>
          <div className="w-full">
            <div className="mt-[30px] flex items-start justify-between p-2">
              <div className="flex flex-row gap-3">
                <p className="text-[16px] leading-[24px] font-normal text-white/60">
                  S/N
                </p>
                <p className="text-[16px] leading-[24px] font-normal text-white/60">
                  Items
                </p>
                <p className="text-[16px] leading-[24px] font-normal text-white/60">
                  QTY (pcs)
                </p>
              </div>
              <div className="flex items-end">
                <p className="text-[16px] leading-[24px] font-normal text-white/60">
                  Price
                </p>
              </div>
            </div>

            <div className="w-full">
              {orderItems.items?.map((list: any, i: number) => {
                return <ListCard key={i} i={i} list={list} />;
              })}
            </div>
          </div>
          <div className="relative mt-[15px] h-[697px] w-full flex-col justify-between rounded-[10px] bg-white px-2 py-3">
            <div className="w-full items-start justify-between space-y-4 text-base font-normal">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>₦{orderItems.sub_total.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Tax</span>
                <span>₦{orderItems.tax.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between border-t pt-2 font-semibold">
                <span>Total</span>
                <span>
                  ₦{(orderItems.sub_total + orderItems.tax).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="absolute bottom-2 flex h-auto w-[96%] flex-col items-center justify-center gap-10">
              <PrimaryButton onClick={handlePayment}>Pay Now</PrimaryButton>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={isOpen} onClose={closeModal}>
        <div className="p-6 text-center">
          <h3 className="mb-4 text-lg font-medium">Payment Failed</h3>
          <p className="mb-4 text-gray-600">
            There was an error processing your payment. Please try again.
          </p>
          <button onClick={closeModal} className="link">
            Close
          </button>
        </div>
      </Modal>

      <PaymentConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmPayment}
        amount={total}
        loading={payment.isPending}
      />
    </>
  );
};

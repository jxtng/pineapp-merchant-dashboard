import { PrimaryInput } from "../inputs/input";
import useInventoryQueries from "@/src/hooks/dashboardQueries/inventoryQueries";
import useOrderQueries from "@/src/hooks/dashboardQueries/orderQueries";
import { authAtom } from "@/src/store/authAtoms";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import {
  classNames,
  formatIsoDate,
  formattedDate,
  notify,
} from "@/src/utils/function";
import { useAtomValue, useSetAtom } from "jotai";
import Image from "next/image";
import { useState } from "react";
import { FaPen } from "react-icons/fa";
import ActionsStatusModal from "../modals/ActionStatusModal";
import DeleteModal from "../modals/DeleteModal";
import Spinner from "../spinner";
import { HiTrash } from "react-icons/hi2";
import { PrimaryButton } from "../button/button";
import Modal, { useModal } from "../modals/modal";
import { usePayment } from "@/src/hooks/usePayment";
import { toast } from "react-hot-toast";
import { PaymentConfirmationModal } from "../modals/PaymentConfirmationModal";
import { SuccessfulPaymentModal } from "../modals/successfulPaymentModal";
import { FaClipboardList } from "react-icons/fa";
import { FaTruckMoving } from "react-icons/fa6";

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
  customer_notes?: string;
  internal_notes?: string;
  is_takeout?: boolean;
};

const OrderCard = (props: OrderCardProps) => {
  const { deleteOrder } = useOrderQueries();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  return (
    <div className="p-4 w-full max-w-[381px] h-full font-manrope bg-primary/[4%] border border-primary rounded-lg flex flex-col justify-between gap-4">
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

      {(props.customer_notes || props.internal_notes || props.is_takeout) && (
        <button
          type="button"
          onClick={() => setShowInstructions(true)}
          className="flex items-center justify-center gap-2 text-primary hover:text-[#006B3D] transition-colors w-full mt-4"
        >
          <FaClipboardList size={16} />
          <span className="text-sm font-medium">Read Order Instructions</span>
        </button>
      )}

      {props?.status?.toLowerCase() !== "completed" && (
        <div className="flex items-center gap-3">
          <button
            title="Delete Order"
            onClick={() => setIsDeleteModalOpen(true)}
            type="button"
            className="flex items-center justify-center h-11 w-11 rounded-md border border-red-500 hover:bg-red-50 transition-colors"
          >
            <HiTrash className="text-red-500 size-5" />
          </button>
          <PrimaryButton
            disabled={
              props.payment_status === "COMPLETED" ||
              props.status === "CANCELED"
            }
            onClick={() => {
              props.onSidebarOpen(<PayTicket orderItems={props} />, "Payment");
            }}
            type="button"
            variant={
              props.payment_status === "COMPLETED" ||
              props.status === "CANCELED"
                ? "transparent"
                : "mid-green"
            }
          >
            {props.payment_status === "COMPLETED"
              ? "Payment Confirmed"
              : props.status === "CANCELED"
              ? "Order Cancelled"
              : "Make Payment"}
          </PrimaryButton>
        </div>
      )}

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        className="max-w-lg"
      >
        <DeleteModal
          isOpen={isDeleteModalOpen}
          setIsOpen={setIsDeleteModalOpen}
          selected={{ name: `Order #${props.order_id}` }}
          handleClose={() => setIsDeleteModalOpen(false)}
          handleDelete={() => deleteOrder.mutate(props.order_id)}
          isLoading={deleteOrder.isPending}
        />
      </Modal>

      <Modal
        isOpen={showInstructions}
        onClose={() => setShowInstructions(false)}
        className="max-w-lg"
      >
        <h3 className="text-lg font-semibold mb-4">Order Instructions</h3>
        <div className="space-y-4">
          {props.is_takeout && (
            <div className="flex items-center gap-2 text-primary">
              <FaTruckMoving size={16} />
              <span className="text-sm font-medium">Takeout Order</span>
            </div>
          )}
          {props.customer_notes && (
            <div>
              <h4 className="text-sm font-medium text-gray-600 mb-1">
                Customer Notes
              </h4>
              <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">
                {props.customer_notes}
              </p>
            </div>
          )}
          {props.internal_notes && (
            <div>
              <h4 className="text-sm font-medium text-gray-600 mb-1">
                Internal Notes
              </h4>
              <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">
                {props.internal_notes}
              </p>
            </div>
          )}
        </div>
        <div className="mt-6 flex justify-end">
          <button
            onClick={() => setShowInstructions(false)}
            className="text-primary hover:text-[#006B3D] font-medium"
          >
            Close
          </button>
        </div>
      </Modal>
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
  const getStatusColor = (status: string = "") => {
    switch (status.toUpperCase()) {
      case "READY":
        return "bg-[#95F699] text-green-800";
      case "PENDING":
        return "bg-[#FFEDBE] text-amber-800";
      case "CANCELED":
        return "bg-red-100 text-red-800";
      case "COMPLETED":
        return "bg-[#B2E8FF] text-blue-800";
      case "CLOSED":
        return "bg-gray-200 text-gray-800";
      case "PAID":
        return "bg-[#95F699] text-green-800";
      case "OPEN":
        return "bg-purple-100 text-purple-800";
      case "PREPARING":
        return "bg-indigo-100 text-indigo-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-row items start justify-between w-full">
        <div className="flex gap-2 flex-row items-start flex-1 w-full">
          <div className="lg:w-[55px] h-[40px] w-[40px] lg:h-[55px] items-center justify-center flex bg-primary rounded-[5px]">
            <p className="lg:text-2xl text-xl text-center text-white font-[500]">
              {number + 1}.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-[500] text-[16px] leading-[24px] text-neutral-800 capitalize">
              {(name?.toLowerCase() || customer_name?.toLowerCase()) ??
                "No name provided"}
            </p>
            <p className="font-[300] text-[12px] text-neutral-800 leading-[18px]">
              ID: {order_id ?? "No ID"}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-3">
          <div className="flex items-center gap-2">
            <div
              className={`px-2 py-1.5 rounded-md font-medium text-sm ${getStatusColor(
                status
              )}`}
            >
              {status}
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
      <div className="flex flex-row my-2 justify-between items-start flex-1 w-full">
        <p className="text-[14px] leading-[18px] lg:text-[16px] w-full items-start font-[300] lg:leading-[24px] text-neutral-800">
          {formatIsoDate(date)}
        </p>
      </div>
      <div className="w-full h-px my-2 bg-[#5E5E5E]" />
    </div>
  );
};

const CardTable: React.FC<{
  items?: any[];
  tax: string;
  sub_total: string;
}> = ({ items, tax, sub_total }) => {
  const Thead = ["Qty", "Items", "Price"];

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
        <p className="text-start w-full flex items-start">Purchase Tax</p>
        <p className=" text-end flex w-full items-end justify-end">₦{tax}</p>
      </div>
      <div className="flex w-full">
        <p className="text-start w-full flex items-start">Sub Total</p>
        <p className=" text-end flex w-full items-end justify-end">
          ₦{sub_total}
        </p>
      </div>
      <div className="flex w-full">
        <p className="text-start w-full flex items-start">Total</p>
        <p className=" text-end flex w-full items-end justify-end">
          ₦{(parseFloat(sub_total) + parseFloat(tax)).toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export const NewCategoryCard: React.FC<{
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
  const setOpenSideBar = useSetAtom(sidebarOptionAtom);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      onClick={onClick}
      className={`w-40 h-36 cursor-pointer border relative p-2.5 rounded-[10px] border-primary ${
        bg ?? "transparent"
      }`}
    >
      {cat_id && (
        <div className="flex flex-row top-4 left-4 absolute items-center gap-2">
          <button type="button" title="Edit" onClick={editClick}>
            <FaPen className="text-neutral-800 size-3.5" />
          </button>

          <button
            type="button"
            title="Delete"
            onClick={() => {
              setIsOpen(true);
            }}
          >
            <HiTrash className="text-red-500 size-4" />
          </button>
        </div>
      )}

      {icon && (
        <Image
          src={icon}
          alt="icon"
          height={28}
          width={28}
          className="absolute rounded-md top-2.5 right-4"
        />
      )}

      <div className="w-full h-full justify-end flex flex-col items-start">
        <p
          className={`text-base font-medium text-left ${
            bg ? "text-white" : "text-neutral-800"
          }`}
        >
          {name}
        </p>
        <p
          className={`text-base font-light text-left ${
            bg ? "text-white" : "text-neutral-800"
          }`}
        >
          {desc}
          {status && (
            <span className="ml-4 text-red-500 font-normal text-[0.5rem]">
              {status}
            </span>
          )}
        </p>
      </div>

      <DeleteModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        selected={{ name: name }}
        handleClose={() => setIsOpen(false)}
        handleDelete={() => deleteCategory.mutate(cat_id)}
        isLoading={deleteCategory?.isPending}
      />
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
}> = ({
  name,
  description,
  value,
  decrement,
  increment,
  inventory,
  price,
  image,
}) => {
  const isOutOfStock = !inventory || inventory <= 0;
  const hasReachedMaxStock = value === inventory;

  return (
    <div
      className={classNames(
        "w-full max-w-[225px] justify-between flex flex-col min-h-[200px] bg-primary/[4%] border p-2 rounded-[10px] relative gap-4",
        isOutOfStock ? "opacity-50 border-red-500" : "border-primary"
      )}
    >
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          {image && (
            <div className="w-12 h-12 rounded-full overflow-hidden relative">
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
            <p className="text-base font-semibold leading-[21px] text-neutral-800">
              {name}
            </p>
          </div>
        </div>
        <p className="text-sm font-normal leading-[21px] text-neutral-800">
          {description}
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-[16px] font-[500] text-primary">
          ₦{price?.toFixed(2)}
        </p>
        <p className="text-[14px] text-gray-600">Stock: {inventory}</p>
        <div className="flex w-full gap-3 justify-end items-center">
          <button
            type="button"
            onClick={decrement}
            disabled={isOutOfStock || !value}
            className={`text-white flex justify-center rounded-full items-center text-center h-[19px] w-[19px] ${
              isOutOfStock || !value
                ? "bg-gray-400 cursor-not-allowed"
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
            className={`text-white flex rounded-full justify-center items-center h-[19px] text-center w-[19px] ${
              isOutOfStock || hasReachedMaxStock
                ? "bg-gray-400 cursor-not-allowed"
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
  const header = ["S/N", "Items", "QTY(pcs)", "Price"];
  const auth: any = useAtomValue(authAtom);
  const subtotal = selectedItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const [customerName, setCustomerName] = useState("");
  const [customerNameError, setCustomerNameError] = useState("");
  const [tableId, setTableId] = useState("");
  const [customerNotes, setCustomerNotes] = useState("");
  const [internalNotes, setInternalNotes] = useState("");
  const [isTakeout, setIsTakeout] = useState(false);

  const tax = subtotal * 0.05;
  const total = subtotal + tax;
  const { createOrder } = useOrderQueries();

  const addOrder = () => {
    let hasError = false;

    if (!customerName.trim()) {
      setCustomerNameError("Customer name is required");
      hasError = true;
    }

    if (hasError) return;

    const items = selectedItems.map((item) => ({
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      product: item?._id,
    }));

    const values = {
      customer_name: customerName.trim(),
      items: items,
      sub_total: subtotal,
      tax: tax,
      discount: 0,
      tax_percent: 5,
      total: total,
      tableId: tableId.trim(),
      customer_notes: customerNotes.trim(),
      internal_notes: internalNotes.trim(),
      is_takeout: isTakeout,
    };

    try {
      createOrder.mutate(values);
    } catch (error) {
      notify("Error creating order", {
        type: "error",
      });
    }
  };

  return (
    <div className="w-full lg:w-[604px] bg-primary font-manrope rounded-[10px] px-4 py-4">
      <div className="text-white gap-2 grid">
        <p className="font-[500] text-2xl">Order Ticket</p>
      </div>
      <div>
        <div className="w-full">
          <div className="items-start mt-[30px] p-2 flex justify-between">
            <div className="flex flex-row gap-3">
              <p className="text-white/60 font-[400] leading-[24px]">S/N</p>
              <p className="text-white/60 font-[400] leading-[24px]">Items</p>
              <p className="text-white/60 font-[400] leading-[24px]">
                QTY (pcs)
              </p>
            </div>
            <div className="flex items-end">
              <p className="text-white/60 font-[400] leading-[24px]">Price</p>
            </div>
          </div>

          <div className="w-full">
            {selectedItems?.length > 0 ? (
              selectedItems?.map((list, i) => {
                return <ListCard key={i} i={i} list={list} />;
              })
            ) : (
              <div className="flex flex-col items-center justify-center py-8 px-4 bg-white rounded-[10px]">
                <p className="text-gray-500 text-center text-base">
                  No items selected
                </p>
                <p className="text-gray-400 text-sm text-center mt-2">
                  Select items to add to your order
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="h-[697px] relative flex-col justify-between px-2 py-3 w-full mt-[15px] bg-white rounded-[10px]">
          <div className="justify-between space-y-4 font-normal text-base w-full items-start">
            <p className=" w-full flex items-start justify-between text-green">
              <p>Sub Total</p>{" "}
              <span>₦{subtotal.toFixed(2).toLocaleString()}</span>
            </p>
            <p className=" w-full flex items-start justify-between text-green">
              Purchase Tax <span>₦{tax.toFixed(2).toLocaleString()}</span>
            </p>
            <hr className="my-15 border-t-2 border-dashed border-gray-400" />
            <p className=" w-full flex items-start justify-between text-green">
              <p>Total</p> <span>₦{total.toFixed(2).toLocaleString()}</span>
            </p>
          </div>

          <div className="items-center absolute bottom-4 justify-center h-auto w-[96%] flex flex-col gap-5">
            <div className="space-y-4 w-full text-center">
              <div className="space-y-1 w-full">
                <PrimaryInput
                  type="text"
                  name="customerName"
                  placeholder="Enter Customer Name"
                  value={customerName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setCustomerName(e.target.value);
                    setCustomerNameError("");
                  }}
                  error={customerNameError}
                />
              </div>

              <div className="space-y-1 w-full">
                <PrimaryInput
                  type="text"
                  name="tableId"
                  placeholder="Enter Table ID (If any)"
                  value={tableId}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setTableId(e.target.value);
                  }}
                />
              </div>

              <div className="space-y-1 w-full">
                <PrimaryInput
                  type="textarea"
                  name="customerNotes"
                  placeholder="Customer Notes (Optional)"
                  value={customerNotes}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setCustomerNotes(e.target.value)
                  }
                />
              </div>

              <div className="space-y-1 w-full">
                <PrimaryInput
                  type="textarea"
                  name="internalNotes"
                  placeholder="Internal Notes (Optional)"
                  value={internalNotes}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setInternalNotes(e.target.value)
                  }
                />
              </div>

              <div className="flex items-center justify-center w-[80%] mx-auto gap-2">
                <input
                  type="checkbox"
                  id="takeout"
                  checked={isTakeout}
                  onChange={(e) => setIsTakeout(e.target.checked)}
                  className="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary cursor-pointer"
                />
                <label
                  htmlFor="takeout"
                  className="text-gray-700 cursor-pointer"
                >
                  Takeout Order
                </label>
              </div>
            </div>

            <PrimaryButton
              disabled={createOrder.isPending || selectedItems?.length < 1}
              onClick={addOrder}
            >
              {createOrder.isPending ? <Spinner /> : "Start Processing Order"}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ListCard: React.FC<{ i?: number; list: List }> = ({ list, i }) => {
  return (
    <div className="items-center mt-[10px] bg-[white] p-2 rounded-[10px] flex justify-between">
      <div className="flex flex-row gap-3 items-center">
        <p className="text-white rounded-full w-8 h-8 justify-center bg-primary p-2 text-center flex items-center text-[14px] font-[400] leading-[21px]">
          {i !== undefined ? i + 1 : ""}
        </p>
        <p className="text-neutral-800 text-[16px] font-[400] leading-[24px]">
          {list.name}
        </p>
        {list.quantity && list.quantity > 0 && list.quantity !== undefined && (
          <p className="text-neutral-800 text-[16px] font-[400] leading-[24px]">
            x {list.quantity}
          </p>
        )}
      </div>
      <div className="flex items-end">
        <p className="text-neutral-800 text-[16px] font-[400] leading-[24px]">
          ₦{list.price.toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export const PayTicket: React.FC<{ orderItems: any }> = ({ orderItems }) => {
  const [paymentMethod, setPaymentMethod] = useState("");
  const { payOrder } = useOrderQueries();
  const setOpenSidebar = useSetAtom(sidebarOptionAtom);
  const payment = usePayment();
  const { isOpen, openModal, closeModal } = useModal();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState("");

  const handlePayment = () => {
    setPaymentMethod("Debit Card or Transfer"); // Cash is not allowed by the backend

    if (paymentMethod === "Cash") {
      payOrder
        .mutateAsync({
          transaction_id: orderItems.order_id || orderItems._id,
          payment_method: "CASH",
        })
        .then(() => setOpenSidebar(false));
    } else {
      setShowConfirmModal(true);
    }
  };

  const confirmPayment = () => {
    const amount = orderItems?.sub_total + orderItems?.tax;

    payment.mutate(
      {
        amount,
        type: "ORDER",
        order_id: orderItems.order_id || orderItems._id,
      },
      {
        onSuccess: (response) => {
          setShowConfirmModal(false);
          const authorizationUrl =
            response?.paymentInfo?.data?.authorization_url;
          if (authorizationUrl) {
            setPaymentUrl(authorizationUrl);
            setShowSuccessModal(true);
          } else {
            toast.success("Payment initiated successfully");
            setOpenSidebar(false);
          }
        },
        onError: (error: any) => {
          toast.error(error?.message || "Payment failed");
          openModal();
        },
      }
    );
  };

  return (
    <>
      <div className="w-full px-3 bg-primary font-manrope rounded-[10px] py-4">
        <div className="text-white gap-4 grid">
          <p className="font-[500] text-[25px] leading-[37px]">Invoice</p>
          <p className="font-[400] text-[16px] leading-[24px] capitalize">
            {(orderItems.name || orderItems.customer_name) ??
              "No name provided"}
          </p>
          <p>
            Invoice ID:{" "}
            <div className="font-bold">
              {(orderItems.order_id || orderItems._id) ?? "No ID"}
            </div>
          </p>
          <p className="font-[400] text-[18px] leading-[24px]">
            {formattedDate}
          </p>
        </div>
        <div>
          <div className="w-full">
            <div className="items-start mt-[30px] p-2 flex justify-between">
              <div className="flex flex-row gap-3">
                <p className="text-white/60 text-[16px] font-[400] leading-[24px]">
                  S/N
                </p>
                <p className="text-white/60 text-[16px] font-[400] leading-[24px]">
                  Items
                </p>
                <p className="text-white/60 text-[16px] font-[400] leading-[24px]">
                  QTY (pcs)
                </p>
              </div>
              <div className="flex items-end">
                <p className="text-white/60 text-[16px] font-[400] leading-[24px]">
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
          <div className="h-[697px] relative flex-col justify-between px-2 py-3 w-full mt-[15px] bg-white rounded-[10px]">
            <div className="justify-between space-y-4 font-normal text-base w-full items-start">
              <p className=" w-full flex items-start justify-between text-green">
                <p>Sub Total</p> <span>₦{orderItems.sub_total}</span>
              </p>
              <p className=" w-full flex items-start justify-between text-green">
                Purchase Tax <span>₦{orderItems.tax.toFixed(3)}</span>
              </p>
              <hr className="my-15 border-t-2 border-dashed border-gray-400" />
              <p className=" w-full flex items-start justify-between text-green">
                <p>Total</p>{" "}
                <span>₦{orderItems.sub_total + orderItems.tax}</span>
              </p>
            </div>

            <div className="items-center absolute bottom-2 justify-center h-auto w-[96%] flex flex-col gap-10">
              {/* CASH ISN'T ALLOWED BY THE BACKEND, SAYS MANUAL PAYMENT ISN'T ALLOWED */}
              {/* <div className="grid grid-cols-2 gap-4 w-[80%] mx-auto">
                {cardDetails.map((item, i) => (
                  <div
                    className="group cursor-pointer"
                    key={i}
                    onClick={() => setPaymentMethod(item.name)}
                  >
                    <div
                      className={classNames(
                        item.name === paymentMethod
                          ? "text-primary border-green"
                          : "text-[#5E5E5E]",
                        "rounded-[8px] border-[1px] border-[#D9D9D9] group-hover:border-primary group-hover:text-primary h-16 lg:h-[6.27rem] grid place-items-center"
                      )}
                    >
                      {item.icon}
                    </div>
                    <p
                      className={classNames(
                        item.name === paymentMethod
                          ? "text-primary font-bold"
                          : "",
                        "text-center group-hover:text-green"
                      )}
                    >
                      {item.name}
                    </p>
                  </div>
                ))}
              </div> */}
              <PrimaryButton onClick={handlePayment}>Pay Now</PrimaryButton>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={isOpen} onClose={closeModal}>
        <div className="p-6 text-center">
          <h3 className="text-lg font-medium mb-4">Payment Failed</h3>
          <p className="text-gray-600 mb-4">
            There was an error processing your payment. Please try again.
          </p>
          <button onClick={closeModal} className="text-primary hover:underline">
            Close
          </button>
        </div>
      </Modal>

      <PaymentConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmPayment}
        amount={orderItems?.sub_total + orderItems?.tax}
        loading={payment.isPending}
      />

      <SuccessfulPaymentModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        paymentUrl={paymentUrl}
      />
    </>
  );
};

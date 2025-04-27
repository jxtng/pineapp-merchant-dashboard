import { FC } from "react";
import { MdOutlineReceipt } from "react-icons/md";
import { formatIsoDate } from "@/src/utils/function";
import { PrimaryButton } from "@/src/components/button/button";
import ActionsStatusModal from "@/src/components/modals/ActionStatusModal";

interface Order {
  _id: string;
  customer_name: string;
  date: string;
  status: string;
  total: number;
  payment_status: string;
  items: any[];
  tax: number;
  sub_total: number;
  tableId?: string;
}

interface OrderTableProps {
  orders: Order[];
  onRowClick: (order: Order) => void;
  onPaymentClick?: (order: Order) => void;
}

const OrderTable: FC<OrderTableProps> = ({
  orders,
  onRowClick,
  onPaymentClick,
}) => {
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
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="overflow-x-auto rounded-lg shadow-md bg-white">
      <table className="min-w-full table-auto border-collapse">
        <thead className="bg-white">
          <tr className="border-b">
            <th className="px-4 py-3 text-left text-gray-600">View Details</th>
            <th className="px-4 py-3 text-left text-gray-600">Customer Name</th>
            <th className="px-4 py-3 text-left text-gray-600">Order ID</th>
            <th className="px-4 py-3 text-left text-gray-600">Order Date</th>
            <th className="px-4 py-3 text-left text-gray-600">Table ID</th>
            <th className="px-4 py-3 text-left text-gray-600">Items</th>
            <th className="px-4 py-3 text-left text-gray-600">Sub Total</th>
            <th className="px-4 py-3 text-left text-gray-600">Tax</th>
            <th className="px-4 py-3 text-left text-gray-600">Total Amount</th>
            <th className="px-4 py-3 text-left text-gray-600">Order Status</th>
            <th className="px-4 py-3 text-left text-gray-600">
              Payment Status
            </th>
            <th className="px-4 py-3 text-left text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => (
            <tr
              key={order._id}
              className={`text-sm text-gray-700 hover:bg-gray-50 border-b ${
                index % 2 === 0 ? "bg-white" : "bg-gray-50"
              }`}
            >
              <td className="px-4 py-3 text-center align-middle">
                <button
                  type="button"
                  className="flex items-center justify-center mx-auto w-8 h-8 bg-[#E6F7EF] text-green-500 rounded-md hover:bg-green-100"
                  title="Click to view"
                  onClick={() => onRowClick(order)}
                >
                  <MdOutlineReceipt size={18} />
                </button>
              </td>
              <td className="px-4 py-3 align-middle capitalize">
                {order.customer_name?.toLowerCase() || "Not provided"}
              </td>
              <td className="px-4 py-3 align-middle">{order._id}</td>
              <td className="px-4 py-3 align-middle">
                {formatIsoDate(order.date)}
              </td>
              <td className="px-4 py-3 align-middle">
                {order.tableId || "N/A"}
              </td>
              <td className="px-4 py-3 align-middle">
                {order.items?.length || 0} items
              </td>
              <td className="px-4 py-3 align-middle">
                ₦{order.sub_total?.toLocaleString()}
              </td>
              <td className="px-4 py-3 align-middle">
                ₦{order.tax?.toLocaleString()}
              </td>
              <td className="px-4 py-3 align-middle">
                ₦{((order.sub_total || 0) + (order.tax || 0)).toLocaleString()}
              </td>
              <td className="px-4 py-3 align-middle">
                <span
                  className={`inline-block px-2 py-1 text-xs font-medium rounded capitalize ${getStatusColor(
                    order.status
                  )}`}
                >
                  {order.status?.toLowerCase()}
                </span>
              </td>
              <td className="px-4 py-3 align-middle">
                <span
                  className={`inline-block px-2 py-1 text-xs font-medium rounded capitalize ${
                    order.payment_status?.toLowerCase() === "completed"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {order.payment_status?.toLowerCase()}
                </span>
              </td>
              <td className="px-4 py-3 align-middle">
                <div className="flex items-center gap-4">
                  {order.status?.toLowerCase() !== "completed" &&
                    order.payment_status?.toLowerCase() !== "completed" && (
                      <PrimaryButton
                        variant="mid-green"
                        onClick={() => onPaymentClick?.(order)}
                        size="sm"
                        className="!py-1 !px-3 !text-sm"
                      >
                        Pay Now
                      </PrimaryButton>
                    )}

                  <ActionsStatusModal
                    order_id={order._id}
                    active={true}
                    currentStatus={order.status}
                    onClick={() => {}}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderTable;

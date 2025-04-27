import { formatIsoDate } from "@/src/utils/function";
import { BsCheck } from "react-icons/bs";
import { FaTruckMoving } from "react-icons/fa6";

interface OrderDetailsProps {
  order: {
    _id: string;
    customer_name: string;
    date: string;
    status: string;
    payment_status: string;
    items: Array<{
      name: string;
      quantity: number;
      price: number;
    }>;
    tax: number;
    sub_total: number;
    tableId?: string;
    customer_notes?: string;
    internal_notes?: string;
    is_takeout?: boolean;
  };
}

const OrderDetails = ({ order }: OrderDetailsProps) => {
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
    <div className="bg-white p-6 rounded-lg max-w-2xl mx-auto">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-semibold mb-1 capitalize">
            {order.customer_name?.toLowerCase()}
          </h3>
          <p className="text-gray-500 text-sm">Order ID: {order._id}</p>
          <p className="text-gray-500 text-sm">
            Date: {formatIsoDate(order.date)}
          </p>
          {order.tableId && (
            <p className="text-gray-500 text-sm">Table ID: {order.tableId}</p>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs text-gray-500 font-medium">
              Order Status
            </span>
            <span
              className={`inline-block px-3 py-1.5 text-sm font-medium rounded-full capitalize ${getStatusColor(
                order.status
              )}`}
            >
              {order.status?.toLowerCase()}
            </span>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs text-gray-500 font-medium">
              Payment Status
            </span>
            <span
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-full capitalize ${
                order.payment_status?.toLowerCase() === "completed"
                  ? "bg-green-100 text-green-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              {order.payment_status?.toLowerCase() === "completed" && (
                <BsCheck className="text-green-800" size={16} />
              )}
              {order.payment_status?.toLowerCase()}
            </span>
          </div>
        </div>
      </div>

      {(order.customer_notes || order.internal_notes || order.is_takeout) && (
        <div className="mb-6 p-4 bg-[#E6F7EF] rounded-lg space-y-3">
          {order.is_takeout && (
            <div className="flex items-center gap-2 text-mid-green">
              <FaTruckMoving size={16} />
              <span className="text-sm font-medium">Takeout Order</span>
            </div>
          )}
          {order.customer_notes && (
            <div>
              <h4 className="text-sm font-medium text-gray-600 mb-1">
                Customer Notes
              </h4>
              <p className="text-sm text-gray-700">{order.customer_notes}</p>
            </div>
          )}
          {order.internal_notes && (
            <div>
              <h4 className="text-sm font-medium text-gray-600 mb-1">
                Internal Notes
              </h4>
              <p className="text-sm text-gray-700">{order.internal_notes}</p>
            </div>
          )}
        </div>
      )}

      <div className="border rounded-lg overflow-hidden mb-6">
        <table className="min-w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Item
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Qty
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Price
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Total
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {order.items.map((item, index) => (
              <tr key={index} className="text-sm">
                <td className="px-4 py-3">{item.name}</td>
                <td className="px-4 py-3 text-right">{item.quantity}</td>
                <td className="px-4 py-3 text-right">
                  ₦{item.price.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right">
                  ₦{(item.quantity * item.price).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between py-2 border-t">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium">
            ₦{order.sub_total.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-gray-600">Purchase Tax (5%)</span>
          <span className="font-medium">₦{order.tax.toLocaleString()}</span>
        </div>
        <div className="flex justify-between py-2 border-t text-lg font-semibold">
          <span>Total</span>
          <span>₦{(order.sub_total + order.tax).toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;

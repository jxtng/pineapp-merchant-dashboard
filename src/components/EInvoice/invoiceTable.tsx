import { FC } from "react";
import { MdOutlineReceipt } from "react-icons/md";
import { formatTimestamp } from "@/src/utils/function";

interface Invoice {
  customerName: string;
  invoiceDate: string;
  totalSum: string;
  paymentStatus: string;
  paymentMethod: string;
  invoiceSource: string;
  invoiceId: string;
  invoiceType: string;
  subTotal: number;
  tax: number;
  items: Array<{ name: string; quantity: number; price: number }>;
}

interface InvoiceTableProps {
  invoices: Invoice[];
  onRowClick: (invoice: Invoice) => void;
}

const InvoiceTable: FC<InvoiceTableProps> = ({ invoices, onRowClick }) => {
  return (
    <div className="overflow-x-auto rounded-lg shadow-md bg-white">
      <table className="min-w-full table-auto border-collapse">
        <thead className="bg-white">
          <tr className="border-b">
            <th className="px-4 py-3 text-left text-gray-600">View Details</th>
            <th className="px-4 py-3 text-left text-gray-600">Customer Name</th>
            <th className="px-4 py-3 text-left text-gray-600">Invoice Date</th>
            <th className="px-4 py-3 text-left text-gray-600">Items</th>
            <th className="px-4 py-3 text-left text-gray-600">Sub Total</th>
            <th className="px-4 py-3 text-left text-gray-600">Tax</th>
            <th className="px-4 py-3 text-left text-gray-600">Total Amount</th>
            <th className="px-4 py-3 text-left text-gray-600">
              Payment Status
            </th>
            <th className="px-4 py-3 text-left text-gray-600">
              Payment Method
            </th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice, index) => (
            <tr
              key={invoice.invoiceId}
              className={`text-sm text-gray-700 hover:bg-gray-50 border-b ${
                index % 2 === 0 ? "bg-white" : "bg-gray-50"
              }`}
            >
              <td className="px-4 py-3 text-center align-middle">
                <button
                  type="button"
                  className="flex items-center justify-center mx-auto w-8 h-8 bg-[#E6F7EF] text-green-500 rounded-md hover:bg-green-100"
                  title="Click to view"
                  onClick={() => onRowClick(invoice)}
                >
                  <MdOutlineReceipt size={18} />
                </button>
              </td>
              <td className="px-4 py-3 align-middle capitalize">
                {invoice.customerName?.toLowerCase() || "Not provided"}
              </td>
              <td className="px-4 py-3 align-middle">{invoice.invoiceDate}</td>
              <td className="px-4 py-3 align-middle">
                {invoice.items?.length || 0} items
              </td>
              <td className="px-4 py-3 align-middle">
                ₦{invoice.subTotal?.toLocaleString()}
              </td>
              <td className="px-4 py-3 align-middle">
                ₦{invoice.tax?.toLocaleString()}
              </td>
              <td className="px-4 py-3 align-middle">{invoice.totalSum}</td>
              <td className="px-4 py-3 align-middle">
                <span
                  className={`inline-block px-2 py-1 text-xs font-medium rounded capitalize ${
                    invoice.paymentStatus?.toLowerCase() === "completed"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {invoice.paymentStatus?.toLowerCase()}
                </span>
              </td>
              <td className="px-4 py-3 align-middle capitalize">
                {invoice.paymentMethod?.toLowerCase() || "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InvoiceTable;

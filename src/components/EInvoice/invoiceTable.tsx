import { FC, useState } from "react";
import { MdOutlineReceipt } from "react-icons/md";
interface Invoice {
  customerName: string;
  invoiceDate: string;
  totalSum: string;
  paymentStatus: string;
  paymentMethod: string;
  invoiceSource: string;
  invoiceId: string;
  invoiceType: string;
}

interface InvoiceTableProps {
  invoices: Invoice[];
  onRowClick: (invoice: Invoice) => void;
}

const InvoiceTable: FC<InvoiceTableProps> = ({ invoices, onRowClick }) => {
  return (
    <>
      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="min-w-full table-auto border-collapse">
          <thead className="text-sm font-semibold text-gray-600">
            <tr>
              <th className="px-4 py-3 border-b border-gray-300">
                View Details
              </th>
              <th className="px-4 py-3 border-b border-gray-300">
                Customer's Name
              </th>
              <th className="px-4 py-3 border-b border-gray-300">
                Invoice Date
              </th>
              <th className="px-4 py-3 border-b border-gray-300">Total Sum</th>
              <th className="px-4 py-3 border-b border-gray-300">
                Payment Status
              </th>
              <th className="px-4 py-3 border-b border-gray-300">
                Payment Method
              </th>
              <th className="px-4 py-3 border-b border-gray-300">
                Invoice Source
              </th>
              <th className="px-4 py-3 border-b border-gray-300">Invoice ID</th>
              <th className="px-4 py-3 border-b border-gray-300">
                Invoice Type
              </th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice, index) => (
              <tr
                key={invoice.invoiceId}
                className={`text-sm text-gray-700 ${
                  index % 2 === 0 ? "bg-[#E6F7EF]" : "bg-[#FFF7F5]"
                }`}
              >
                <td className="flex flex-col items-center justify-center px-4 py-3 text-center align-middle">
                  <button
                    className="flex items-center justify-center w-8 h-8 bg-[#E6F7EF] text-green-500 rounded-md hover:bg-green-100"
                    title="Click to view"
                  >
                    <MdOutlineReceipt
                      size={20}
                      key={invoice.invoiceId}
                      onClick={() => onRowClick(invoice)}
                    />
                  </button>
                  <span className="text-[8px] text-gray-500">VIEW</span>
                </td>
                <td className="px-4 py-3 align-middle capitalize">
                  {invoice.customerName.toLowerCase() || "Not defined"}
                </td>
                <td className="px-4 py-3 align-middle">
                  {invoice.invoiceDate}
                </td>
                <td className="px-4 py-3 align-middle">{invoice.totalSum}</td>
                <td className="px-4 py-3 align-middle">
                  <span
                    className={`inline-block px-2 py-1 text-xs font-medium rounded capitalize ${
                      invoice.paymentStatus.toLowerCase() ===
                        "payment confirmed" ||
                      invoice.paymentStatus.toLowerCase() === "completed"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {invoice.paymentStatus.toLowerCase() || "Not defined"}
                  </span>
                </td>
                <td className="px-4 py-3 align-middle">
                  {invoice.paymentMethod || "Not defined"}
                </td>
                <td className="px-4 py-3 align-middle">
                  {invoice.invoiceSource || "Not defined"}
                </td>
                <td className="px-4 py-3 align-middle text-green-600 font-semibold">
                  {invoice.invoiceId || "Not defined"}
                </td>
                <td className="px-4 py-3 align-middle">
                  {invoice.invoiceType || "Not defined"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default InvoiceTable;

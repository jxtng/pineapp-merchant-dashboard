import { FC, useState } from 'react';
import { MdOutlineReceipt } from 'react-icons/md';
import Modal, { useModal } from '../modals/modal';
import SelectedItemModal from '../modals/SelectedItemModal';  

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
}

const InvoiceTable: FC<InvoiceTableProps> = ({ invoices }) => {
  const { isOpen, openModal, closeModal } = useModal();
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const handleRowClick = (invoice: Invoice) => {
    setSelectedInvoice(invoice);  
    openModal();  
  };

  return (
    <>
      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="min-w-full table-auto border-collapse">
          {/* Table Header */}
          <thead className="text-sm font-semibold text-gray-600">
            <tr>
              <th className="px-4 py-3 text-center border-b border-gray-300">
                <input type="checkbox" />
              </th>
              <th className="px-4 py-3 border-b border-gray-300">Invoice Details</th>
              <th className="px-4 py-3 border-b border-gray-300">Customer's Name</th>
              <th className="px-4 py-3 border-b border-gray-300">Invoice Date</th>
              <th className="px-4 py-3 border-b border-gray-300">Total Sum</th>
              <th className="px-4 py-3 border-b border-gray-300">Payment Status</th>
              <th className="px-4 py-3 border-b border-gray-300">Payment Method</th>
              <th className="px-4 py-3 border-b border-gray-300">Invoice Source</th>
              <th className="px-4 py-3 border-b border-gray-300">Invoice ID</th>
              <th className="px-4 py-3 border-b border-gray-300">Invoice Type</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {invoices.map((invoice, index) => (
              <tr
                key={invoice.invoiceId}
                className={`text-sm text-gray-700 ${
                  index % 2 === 0 ? 'bg-[#E6F7EF]' : 'bg-[#FFF7F5]'
                }`}
                onClick={() => handleRowClick(invoice)}  // Handle row click to open modal
              >
                {/* Checkbox */}
                <td className="px-4 py-3 text-center align-middle">
                  <input type="checkbox" />
                </td>

                {/* Invoice Details */}
                <td className="px-4 py-3 text-center align-middle">
                  <button
                    className="flex items-center justify-center w-8 h-8 bg-[#E6F7EF] text-green-500 rounded-md hover:bg-green-100"
                    title="Click to view"
                  >
                    <MdOutlineReceipt size={20} />
                  </button>
                </td>

                <td className="px-4 py-3 align-middle">{invoice.customerName}</td>
                <td className="px-4 py-3 align-middle">{invoice.invoiceDate}</td>
                <td className="px-4 py-3 align-middle">{invoice.totalSum}</td>

                <td className="px-4 py-3 align-middle">
                  <span
                    className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                      invoice.paymentStatus === 'Payment Confirmed'
                        ? 'bg-green-100 text-green-600'
                        : 'bg-red-100 text-red-600'
                    }`}
                  >
                    {invoice.paymentStatus}
                  </span>
                </td>

                <td className="px-4 py-3 align-middle">{invoice.paymentMethod}</td>
                <td className="px-4 py-3 align-middle">{invoice.invoiceSource}</td>
                <td className="px-4 py-3 align-middle text-green-600 font-semibold">
                  {invoice.invoiceId}
                </td>

                <td className="px-4 py-3 align-middle">{invoice.invoiceType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for showing the invoice details */}
      {selectedInvoice && (
        <Modal isOpen={isOpen} onClose={closeModal}>
          <SelectedItemModal selected={selectedInvoice} hideTitle />
        </Modal>
      )}
    </>
  );
};

export default InvoiceTable;

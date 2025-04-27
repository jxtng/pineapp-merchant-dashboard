import TCell from "@/src/components/table/TCell";
import Thead from "@/src/components/table/Thead";
import { addCommasToNumber } from "@/src/utils/function";
import { FaCheck } from "react-icons/fa6";

const SelectedItemModal = ({
  selected,
  hideTitle,
}: {
  selected: Record<string, any>;
  hideTitle?: boolean;
}) => {
  if (!selected) return null;

  const formattedDate = new Date(selected.invoiceDate).toLocaleString();

  return (
    <div>
      <div className="max-w-[90%] mx-auto max-h-[85vh] overflow-auto no-scrollbar">
        {!hideTitle && (
          <h2 className="text-center text-2xl font-bold mb-6 text-[#008B4D]">
            PURCHASE INVOICE DETAILS
          </h2>
        )}
        <section className="bg-white rounded-lg shadow-sm space-y-6">
          {/* Header Information */}
          <div className="border-b pb-4">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-4">
                  {selected.customerName || "No name provided"}
                </h3>
                <p className="text-gray-600 mt-1">
                  Invoice ID:{" "}
                  <span className="font-semibold">{selected.invoiceId}</span>
                </p>
                <p className="text-gray-600">
                  Order No:{" "}
                  <span className="font-semibold">
                    {selected.invoiceSource || "N/A"}
                  </span>
                </p>
              </div>
              <div className="text-right">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium capitalize mb-2 ${
                    selected.paymentStatus.toLowerCase() === "completed" ||
                    selected.paymentStatus.toLowerCase() === "payment confirmed"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {selected.paymentStatus.toLowerCase() === "completed" ||
                  selected.paymentStatus.toLowerCase() ===
                    "payment confirmed" ? (
                    <FaCheck className="mr-1 h-3 w-3" />
                  ) : null}
                  {selected.paymentStatus.toLowerCase()}
                </span>
                <p className="text-gray-600 text-sm mt-2">{formattedDate}</p>
              </div>
            </div>
            <div className="flex gap-4 text-sm text-gray-600">
              {selected.paymentMethod && (
                <span>Payment Method: {selected.paymentMethod}</span>
              )}
              {selected.transactionId && (
                <span>Transaction ID: {selected.transactionId}</span>
              )}
            </div>
          </div>

          {/* Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <Thead text="Items" className="px-4 py-3" />
                  <Thead text="Quantity" className="px-4 py-3 text-center" />
                  <Thead text="Price" className="px-4 py-3 text-right" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {selected.items?.map((item: any) => (
                  <tr key={item.name} className="hover:bg-gray-50">
                    <TCell className="px-4 py-3">{item.name}</TCell>
                    <TCell className="px-4 py-3 text-center">
                      {item.quantity}
                    </TCell>
                    <TCell className="px-4 py-3 text-right">
                      ₦{addCommasToNumber(item.price)}
                    </TCell>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary Section */}
          <div className="border-t pt-4">
            <div className="space-y-3 text-right">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₦{addCommasToNumber(selected.subTotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Purchase Tax (5%)</span>
                <span>₦{addCommasToNumber(selected.tax)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>VAT</span>
                <span>₦{addCommasToNumber(selected.vat)}</span>
              </div>
              <div className="flex justify-between text-xl font-semibold border-t py-3">
                <span>Total</span>
                <span>{addCommasToNumber(selected.totalSum)}</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SelectedItemModal;

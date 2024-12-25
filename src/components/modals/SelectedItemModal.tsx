import TCell from '@/src/components/table/TCell';
import Thead from '@/src/components/table/Thead';
import { addCommasToNumber } from '@/src/utils/function';
import { FaCheck } from 'react-icons/fa6';

const SelectedItemModal = ({
  selected,
  hideTitle,
}: {
  selected: Record<string, any>;
  hideTitle?: boolean;
}) => {
  if (!selected) {
    return null; // If no selected invoice, render nothing
  }

  // Format invoice date dynamically, you can adjust this depending on the date format from the selected invoice
  const formattedDate = new Date(selected.invoiceDate).toLocaleString();

  return (
    <div>
      <div className="max-w-[90%] mx-auto max-h-[85vh] overflow-auto no-scrollbar">
        {!hideTitle && (
          <h2 className="text-center text-lg font-bold">
            END OF DAY (EOD) PURCHASE INVOICE
          </h2>
        )}
        <section className="divide-y">
          <div>
            <p className="flex justify-between items-center gap-4 mb-2">
              <span className="text-2xl font-medium">{selected.customerName}</span>
              <span className="rounded flex gap-1 text-green bg-[#E3FFE4] items-center h-[2.4794rem] px-2.5">
                <FaCheck />
                {selected.paymentStatus}
              </span>
            </p>

            <p className="flex justify-between items-center gap-4">
              <span>{formattedDate}</span>
              <p className="text-center mt-5 mb-2.5">
              Order No: <strong>{selected.invoiceSource || 'N/A'}</strong>
            </p>
            </p>
            <span>
                Invoice ID: <strong>{selected.invoiceId}</strong>
              </span>
          </div>
          <div>
            <table className="w-full">
              <thead>
                <tr className="opacity-60">
                  <Thead
                    text="Items"
                    className="px-0 py-2 first-of-type:pl-0"
                  />
                  <Thead text="Qty(pcs)" className="py-2" />
                  <Thead text="Price" className="py-2" />
                </tr>
              </thead>
              <tbody className="text-xl">
                {selected.items?.map((item: any) => (
                  <tr key={item.name}>
                    <TCell className="px-0 py-2 first-of-type:pl-0">
                      <span>{item.name}</span>
                    </TCell>
                    <TCell className="py-2">
                      <span>{item.quantity}</span>
                    </TCell>
                    <TCell className="py-2">
                      <span>₦{addCommasToNumber(item.price)}</span>
                    </TCell>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <div className="font-semibold text-lg pt-5 lg:pt-10 space-y-5 xxl:space-y-10">
              <h4 className="flex justify-between items-center gap-4">
                Sub Total <span>₦{addCommasToNumber(selected.subTotal)}</span>
              </h4>
              <h4 className="flex justify-between items-center gap-4">
                Purchase Tax (5%) <span>₦{addCommasToNumber(selected.tax)}</span>
              </h4>
              <h4 className="flex justify-between items-center gap-4">
                VAT <span>₦{addCommasToNumber(selected.vat)}</span>
              </h4>
              <hr className="border-t border-gray-300 my-4" />
              <h4 className="text-[#050404] flex justify-between items-center gap-4">
                Total <span>₦{addCommasToNumber(selected.totalSum)}</span>
              </h4>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SelectedItemModal;

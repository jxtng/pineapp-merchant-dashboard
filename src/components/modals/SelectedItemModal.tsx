import TCell from '@/src/components/table/TCell';
import Thead from '@/src/components/table/Thead';
import { addCommasToNumber } from '@/src/utils/function';
import { mockItems } from '@/src/utils/mockdata';
import { FaCheck } from 'react-icons/fa6';

const SelectedItemModal = ({
  selected,
  hideTitle,
}: {
  selected: Record<string, any>;
  hideTitle?: boolean;
}) => {
  return (
    <div>
      <div className="max-w-[90%] mx-auto max-h-[85vh] overflow-auto no-scrollbar">
        {!hideTitle && (
          <h2 className="text-center text-lg font-bold">
            END OF DAY (EOD) PURCHASE INVOICE
          </h2>
        )}
        <section className="divide-y">
          <div className="">
            <p className="flex justify-between items-center gap-4 mb-2">
              <span className="text-2xl font-medium">{selected?.name}</span>
              <span className="rounded flex gap-1 text-green bg-[#E3FFE4] items-center h-[2.4794rem] px-2.5">
                <FaCheck />
                Paid
              </span>
            </p>

            <p className="flex justify-between items-center gap-4">
              <span>Fri. June 21st, 2024, 12:00am</span>
              <span>
                Invoice ID: <strong>EF13425698790</strong>
              </span>
            </p>
            <p className="text-center mt-5 mb-2.5">
              C-TTIN ID: <strong>1965387024</strong>
            </p>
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
                {mockItems.map((item) => (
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
                Sub Total <span>₦11,800</span>
              </h4>
              <h4 className="flex justify-between items-center gap-4">
                Purchase Tax (5%) <span>₦590</span>
              </h4>
              <h4 className="flex justify-between items-center gap-4">
                VAT <span>₦590</span>
              </h4>
              <hr className="border-t border-gray-300 my-4" /> {/* Line before Total */}
              <h4 className="text-[#050404] flex justify-between items-center gap-4">
                Total <span>₦12,980</span>
              </h4>
              {/* <h4 className="flex justify-between items-center gap-4">
                Commission Earned (5%) <span>₦590</span>
              </h4> */}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default SelectedItemModal;

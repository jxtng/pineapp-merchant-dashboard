
import Inventory from "@/src/components/dashboard/inventory";
import StockManager from "@/src/components/dashboard/stockManager";
type Props = {};

function MerchantInventory({}: Props) {
  return (
    <div>
      <StockManager />
    </div>
  );
}

export default MerchantInventory;

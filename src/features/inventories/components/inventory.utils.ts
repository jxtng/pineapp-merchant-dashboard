import { Inventory, NewInventoryInput } from "../inventory.schema";

export const getInventoryDefaultValues = (
  data?: Inventory,
): NewInventoryInput => {
  return {
    name: data?.name ?? "",
    category: data?.category.map((cat: any) => cat._id || cat) ?? [],
    description: data?.description ?? "",
    availability: data?.availability ?? false,
    image: data?.image ?? "",
    inventory: data?.inventory ?? "",
    cost_price: data?.cost_price ?? "",
    perishable: data?.perishable ?? false,
    unit_of_measure: data?.unit_of_measure ?? "",
    expected_revenue: data?.expected_revenue ?? "",
    restock_threshold: data?.restock_threshold ?? "",
  };
};

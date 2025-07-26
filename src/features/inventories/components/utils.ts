import { Inventory, NewInventoryInput } from "../schema";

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
    price: data?.price ?? "",
    perishable: data?.perishable ?? false,
    unit_of_measure: data?.unit_of_measure ?? "",
    expected_revenue: data?.expected_revenue ?? "",
  };
};

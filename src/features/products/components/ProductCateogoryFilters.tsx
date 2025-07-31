import { CategoryAction } from "@/components/dashboard/products/CategoryActions";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useProductCategories } from "@/features/products/product.api";
import { ProductQueryParams } from "@/features/products/product.schema";
import { FaChevronDown } from "react-icons/fa6";

interface ProductCategoryFiltersProps {
  setFilterOption: React.Dispatch<React.SetStateAction<ProductQueryParams>>;
  filterOption: ProductQueryParams;
}

export const ProductCategoryFilters = ({
  filterOption,
  setFilterOption,
}: ProductCategoryFiltersProps) => {
  const productCategories = useProductCategories();

  return (
    <Collapsible>
      <CollapsibleTrigger asChild>
        <Button variant="ghost">
          <span className="text-lg font-semibold">Categories Filter</span>
          <FaChevronDown />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-2 flex w-full flex-wrap items-center justify-start gap-3">
        <button
          type="button"
          className={`rounded-sm border-b-2 px-5 py-2.5 text-base font-medium capitalize transition-all duration-300 ${
            !filterOption.category
              ? "border-primary text-primary shadow-sm"
              : "border-gray-50"
          }`}
          onClick={() =>
            setFilterOption((fo) => {
              const { category, ...filterWithoutCategory } = fo;
              return filterWithoutCategory;
            })
          }
        >
          All
        </button>
        {productCategories.data?.categories?.map((category) => (
          <CategoryAction
            key={category._id}
            categoryId={category._id}
            render={({ openMenu }) => (
              <button
                className={`rounded-sm border-b-2 px-4 py-2 text-sm font-medium capitalize transition-all duration-300 ${
                  filterOption.category === category._id
                    ? "border-primary text-primary shadow-sm"
                    : "border-gray-50"
                }`}
                onClick={() =>
                  setFilterOption((fo) => ({ ...fo, category: category._id }))
                }
                onContextMenu={(e) => {
                  e.preventDefault();
                  openMenu();
                }}
              >
                {category.name}
              </button>
            )}
          />
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
};

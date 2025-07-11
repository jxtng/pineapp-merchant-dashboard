import Link from "next/link";
import React, { useState, ReactNode } from "react";
import { PrimaryButton } from "../button/button";
import Select from "../select/select";
import { CategoryAction } from "../dashboard/products/CategoryActions";
import { FaChevronDown, FaPlus, FaUpload } from "react-icons/fa6";
import { SidebarDrawer } from "./sidebarDrawer";
import { NewCategoryForm, ProductForm } from "../updateCards.tsx/ProductForm";
import useProductMutations, {
  useProductCategories,
} from "@/src/hooks/dashboardQueries/productQueries";
import { ProductQueryParams } from "@/src/schemas/product.schema";
import { openFileDialog } from "@/src/utils/form.util";
import toast from "react-hot-toast";
import { classNames } from "@/src/utils/function";

interface HeaderProps {
  setSearchKeyword: (keyword: string) => void;
  setStockFilter?: (filter: string) => void;
  children?: ReactNode;
  setFilterOption: React.Dispatch<React.SetStateAction<ProductQueryParams>>;
  filterOption: ProductQueryParams;
}

interface ProductCategoryFiltersProps {
  filterOption: HeaderProps["filterOption"];
  setFilterOption: HeaderProps["setFilterOption"];
}

const ProductCategoryFilters = ({
  filterOption,
  setFilterOption,
}: ProductCategoryFiltersProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const productCategories = useProductCategories();

  return (
    <>
      <button
        className="flex items-center gap-2 absolute top-0 left-0"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold">Categories Filter</span>
        <FaChevronDown
          className={classNames(
            "transition-transform",
            !isOpen && "rotate-180"
          )}
        />
      </button>
      <div
        className={classNames(
          "flex flex-wrap w-full gap-3 items-center justify-start overflow-hidden transition-all duration-300",
          !isOpen && "h-0"
        )}
      >
        <button
          type="button"
          className={`font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm ${
            !filterOption.category
              ? "shadow-sm border-primary text-primary"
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
                className={`font-medium capitalize px-4 py-2 text-sm transition-all duration-300 border-b-2 rounded-sm ${
                  filterOption.category === category._id
                    ? "shadow-sm border-primary text-primary"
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
      </div>
    </>
  );
};

export const MenuLayout: React.FC<HeaderProps> = ({
  setFilterOption,
  setSearchKeyword,
  setStockFilter,
  children,
  filterOption,
}) => {
  const [drawerContent, setDrawerContent] = useState<
    null | "addCategory" | "addProduct"
  >(null);
  const { uploadBulkProducts } = useProductMutations();

  const handleBulkProductsUpload = async () => {
    const files = await openFileDialog(
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,.csv,.xlsx"
    );
    if (files.length === 0) return toast("No file selected");

    uploadBulkProducts.mutateWithToast(files[0]);
  };

  return (
    <div className="font-manrope relative">
      <div className="flex items-start justify-end">
        <PrimaryButton
          size="sm"
          onClick={handleBulkProductsUpload}
          title="Upload bulk products using csv"
        >
          <FaUpload />
          Upload Bulk Products (CSV)
        </PrimaryButton>
        <div className="flex flex-col items-end">
          <PrimaryButton
            size="sm"
            onClick={() => setDrawerContent("addCategory")}
            title="Add New Product Category"
          >
            <FaPlus />
            Add Parent Category
          </PrimaryButton>
          <span className="text-xs text-gray-500 mt-1">
            (Required before adding products)
          </span>
        </div>
      </div>
      <ProductCategoryFilters
        filterOption={filterOption}
        setFilterOption={setFilterOption}
      />
      <div className="flex gap-3 justify-end mb-4">
        <PrimaryButton variant="transparent">
          <Link href="/dashboard/service-requests">Service Request</Link>
        </PrimaryButton>

        <PrimaryButton onClick={() => setDrawerContent("addProduct")}>
          Add New Product Item
        </PrimaryButton>
      </div>

      <div className="flex w-full justify-end items-center gap-3">
        <div className="flex w-full gap-2 lg:gap-4">
          <input
            placeholder="Search for a product..."
            type="search"
            className="w-full p-3 rounded-[10px] border-primary/[26%] border-[1px] bg-green-50/50"
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
        </div>

        <div className="flex whitespace-nowrap flex-row gap-3">
          <div className="w-full lg:w-fit">
            <Select
              variant="coloured"
              placeholder="Filter"
              options={[
                { label: "All Stock", value: "all" },
                { label: "In Stock", value: "in_stock" },
                { label: "Low Stock", value: "low_stock" },
                { label: "Out of Stock", value: "out_of_stock" },
              ]}
              name="stockFilter"
              buttonClasses="min-w-[175px]"
              onSelect={(option: { label: string; value: string }) => {
                setStockFilter?.(option.value);
              }}
            />
          </div>
        </div>
      </div>
      {children}

      <SidebarDrawer
        open={!!drawerContent}
        onOpenChange={() => setDrawerContent(null)}
        title={
          drawerContent === "addCategory"
            ? "Add New Parent Category"
            : drawerContent === "addProduct"
            ? '"Add New Product"'
            : ""
        }
      >
        {drawerContent === "addCategory" && (
          <NewCategoryForm handleDrawerClose={() => setDrawerContent(null)} />
        )}
        {drawerContent === "addProduct" && <ProductForm />}
      </SidebarDrawer>
    </div>
  );
};

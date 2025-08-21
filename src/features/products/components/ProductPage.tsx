"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FaPlus, FaUpload } from "react-icons/fa6";
import { ProductCategoryForm } from "./ProductCategoryForm";
import { ProductCategoryFilters } from "./ProductCateogoryFilters";
import { ProductForm } from "@/features/products/components/ProductForm";
import Link from "next/link";
import { ProductQueryParams } from "@/features/products/product.schema";
import Select from "@/components/select/select";
import useDebounce from "@/hooks/useDebounce";
import { ProductTable } from "./ProductTable";
import { Input } from "@/components/ui/input";
import { BulkProductsUploadDialog } from "../../../components/dashboard/products/BulkProductsUploadDialog";

export const ProductPage = () => {
  const [filterOption, setFilterOption] = useState<ProductQueryParams>({});
  const [stockFilter, setStockFilter] = useState<
    "all" | "out_of_stock" | "in_stock" | "low_stock"
  >("all");
  const [searchKeyword, setSearchKeyword] = useState("");
  const productSearchQuery = useDebounce(searchKeyword, 800);

  return (
    <div>
      <div className="flex items-start justify-end gap-4">
        <BulkProductsUploadDialog
          render={(openDialog) => (
            <Button
              size="sm"
              onClick={openDialog}
              title="Upload bulk products using csv"
            >
              <FaUpload />
              Upload Bulk Products (CSV or Excel)
            </Button>
          )}
        />

        <div className="flex flex-col items-end">
          <ProductCategoryForm>
            <Button size="sm" title="Add New Product Category">
              <FaPlus />
              Add Parent Category
            </Button>
          </ProductCategoryForm>
          <span className="mt-1 text-xs text-gray-500">
            (Required before adding products)
          </span>
        </div>
      </div>

      <ProductCategoryFilters
        filterOption={filterOption}
        setFilterOption={setFilterOption}
      />

      <div className="mb-4 flex justify-end gap-3">
        <Button variant="primary-outline" asChild>
          <Link href="/dashboard/service-requests">Service Request</Link>
        </Button>

        <ProductForm>
          <Button>Add New Product Item</Button>
        </ProductForm>
      </div>

      <div className="my-4 flex w-full items-center justify-end gap-4">
        <Input
          placeholder="Search for a product..."
          type="search"
          className=""
          onChange={(e) => setSearchKeyword(e.target.value)}
        />

        <div className="flex flex-row gap-3 whitespace-nowrap">
          <div className="w-full lg:w-fit">
            <Select
              variant="coloured"
              placeholder="Filter"
              options={
                [
                  { label: "All Stock", value: "all" },
                  { label: "In Stock", value: "in_stock" },
                  { label: "Low Stock", value: "low_stock" },
                  { label: "Out of Stock", value: "out_of_stock" },
                ] as const
              }
              name="stockFilter"
              buttonClasses="min-w-[175px]"
              onSelect={(option) => {
                setStockFilter?.(option.value);
              }}
            />
          </div>
        </div>
      </div>

      <ProductTable
        filterOption={{
          ...filterOption,
          query: productSearchQuery,
        }}
        setFilterOption={setFilterOption}
      />
    </div>
  );
};

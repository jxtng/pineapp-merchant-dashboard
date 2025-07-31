"use client";
import { useState } from "react";
import { DataTable, useDataTable } from "@/components/table/data-table";
import useProductMutations, {
  useProducts,
} from "@/features/products/product.api";
import {
  Product,
  ProductQueryParams,
} from "@/features/products/product.schema";
import { ColumnDef } from "@tanstack/react-table";
import { FaEllipsisVertical, FaPen, FaTrash } from "react-icons/fa6";
import { ConfirmationDialog } from "@/components/modals/DeleteConfirmationModal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ProductForm } from "./ProductForm";

type Actions = "edit" | "delete";
type ProductTableProps = {
  filterOption: ProductQueryParams;
  setFilterOption: React.Dispatch<React.SetStateAction<ProductQueryParams>>;
};

export const ProductTable = ({
  filterOption,
  setFilterOption,
}: ProductTableProps) => {
  const products = useProducts(filterOption);
  const { deleteProduct } = useProductMutations();
  const [action, setAction] = useState<
    { product: Product; action: Actions } | { product?: null; action?: null }
  >({});

  const totalPages = Math.ceil(
    (products.data?.meta.total || 0) / (products.data?.meta.limit || 1),
  );

  const columns: ColumnDef<Product>[] = [
    // {
    //   header: "Product",
    //   accessorKey: "product",
    //   cell: ({ row }) => (
    //     <Image
    //       src={row.original || "/images/shopping-bag.png"}
    //       alt="Product"
    //       width={27}
    //       height={27}
    //       className="object-cover"
    //       onError={(e: any) => {
    //         e.target.src = "/images/shopping-bag.png";
    //       }}
    //     />
    //   ),
    // },
    {
      header: "",
      id: "actions",
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger>
            <FaEllipsisVertical />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem
              onClick={() =>
                setAction({ action: "edit", product: row.original })
              }
            >
              <FaPen /> Edit Product
            </DropdownMenuItem>
            <DropdownMenuItem
              data-variant="destructive"
              onClick={() =>
                setAction({ action: "delete", product: row.original })
              }
            >
              <FaTrash /> Delete Product
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
    {
      header: "Product Name",
      accessorKey: "name",
    },
    {
      header: "Item Id",
      accessorKey: "_id",
    },
    {
      header: "Stock",
      accessorKey: "inventory",
    },
    {
      header: "Category",
      accessorKey: "category",
      cell: ({ row }) => (
        <span className="capitalize">
          {row.original.category?.map((item: any) => item.name)?.join(", ")}
        </span>
      ),
    },
    {
      header: "Sub Category",
      accessorKey: "sub_category",
      cell: ({ row }) => (
        <span className="capitalize">
          {row.original.sub_category
            ?.map((item: any) => item.name)
            ?.join(", ") || "N/A"}
        </span>
      ),
    },
    { header: "Price", accessorKey: "price" },
    {
      header: "Availability",
      accessorKey: "availability",
      cell: ({ row }) => (
        <>
          {row.original.inventory === 0 ? (
            <p className="font-normal text-red-500">Out of Stock</p>
          ) : row.original.inventory <= 10 ? (
            <p className="font-normal text-[#FF7043]">Low Stock</p>
          ) : (
            <p
              className={`font-normal ${
                row.original.availability ? "text-primary" : "text-red-500"
              }`}
            >
              {row.original.availability ? "In Stock" : "Unavailable"}
            </p>
          )}
        </>
      ),
    },
  ];

  const table = useDataTable({
    data: products.data?.products ?? [],
    columns,
  });

  return (
    <div>
      <DataTable
        table={table}
        isLoading={products.isPending}
        error={products.error?.message}
        pageSize={totalPages}
        page={products.data?.meta.page}
        setPage={(page) => setFilterOption((fo) => ({ ...fo, page }))}
      />

      {action.action === "delete" && (
        <ConfirmationDialog
          open={true}
          onOpenChange={() => setAction({})}
          title="Delete this product?"
          description={`Product name: ${action.product.name}`}
          onConfirm={async () => {
            await new Promise((res) => {
              deleteProduct.mutate(action.product?._id ?? "", {
                onSuccess: res,
              });
            });
          }}
        />
      )}

      {action.action === "edit" && <ProductForm data={action.product} />}
    </div>
  );
};

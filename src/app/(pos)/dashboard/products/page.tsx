"use client";

import { usePermissions } from "@/src/hooks/dashboardQueries/usePermissions";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react"; // Added useMemo
import { MenuLayout } from "@/src/components/layouts/menuLayout";
import DeleteModal from "@/src/components/modals/DeleteModal";
import Table from "@/src/components/table/Table";
import useProductMutations, {
  useProducts,
} from "@/src/hooks/dashboardQueries/productQueries";
import Image from "next/image";
import { useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
import { SidebarDrawer } from "@/src/components/layouts/sidebarDrawer";
import { ProductForm } from "@/src/components/updateCards.tsx/ProductForm";
import { ProductQueryParams } from "@/src/schemas/product.schema";

export default function UnifiedProductsPage() {
  const { currentUserPermissions } = usePermissions();
  const router = useRouter();
  const isAdmin = currentUserPermissions?.products === true;

  useEffect(() => {
    if (!isAdmin) {
      router.push("/dashboard");
    }
  }, [isAdmin, router]);

  const [filterOption, setFilterOption] = useState<ProductQueryParams>({});
  const [searchKeyword, setSearchKeyword] = useState("");
  const [stockFilter, setStockFilter] = useState("all");
  const { deleteProduct } = useProductMutations();

  const allProducts = useProducts(filterOption);

  const totalPages =
    Math.ceil(allProducts.data?.meta.total / allProducts.data?.meta.limit) || 0;

  const [isOpen, setIsopen] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);

  const filteredOrderCards = allProducts?.data?.products?.filter(
    (list: any) => {
      const matchesSearch =
        list?.name?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        list?.order?.some((item: any) =>
          item.item.toLowerCase().includes(searchKeyword.toLowerCase())
        );

      const matchesStock =
        stockFilter === "all" ||
        (stockFilter === "in_stock" && list.inventory > 10) ||
        (stockFilter === "low_stock" &&
          list.inventory <= 10 &&
          list.inventory > 0) ||
        (stockFilter === "out_of_stock" && list.inventory === 0);

      return matchesSearch && matchesStock;
    }
  );

  const theader = [
    {
      Header: "Product",
      accessor: "product",
      Cell: (row: any) => (
        <Image
          src={row.image || "/images/shopping-bag.png"}
          alt="Product"
          width={27}
          height={27}
          className="object-cover"
          onError={(e: any) => {
            e.target.src = "/images/shopping-bag.png";
          }}
        />
      ),
    },
    {
      Header: "Product Name",
      accessor: "name",
      Cell: (row: any) => <span>{row.name}</span>,
    },
    {
      Header: "Item Id",
      accessor: "_id",
      Cell: (row: any) => <span className="inline-block">{row._id}</span>,
    },
    {
      Header: "Stock",
      accessor: "inventory",
      Cell: (row: any) => <span>{row.inventory}</span>,
    },
    {
      Header: "Category",
      accessor: "category",
      Cell: (row: any) => (
        <span className="capitalize">
          {row?.category?.map((item: any) => item.name)?.join(", ")}
        </span>
      ),
    },
    {
      Header: "Sub Category",
      accessor: "sub_category",
      Cell: (row: any) => (
        <span className="capitalize">
          {row?.sub_category?.map((item: any) => item.name)?.join(", ") ||
            "N/A"}
        </span>
      ),
    },
    { Header: "Price", accessor: "price" },
    {
      Header: "Availability",
      accessor: "availability",
      Cell: (row: any) => (
        <>
          {row.inventory === 0 ? (
            <p className="text-red-500 font-[400]">Out of Stock</p>
          ) : row.inventory <= 10 ? (
            <p className="text-[#FF7043] font-[400]">Low Stock</p>
          ) : (
            <p
              className={`font-[400] ${
                row.availability ? "text-primary" : "text-red-500"
              }`}
            >
              {row.availability ? "In Stock" : "Unavailable"}
            </p>
          )}
        </>
      ),
    },
    {
      Header: "",
      accessor: "",
      Cell: (row: any) => (
        <div className="flex gap-4">
          <SidebarDrawer
            title="Edit Product"
            renderTrigger={(_, setOpen) => (
              <button
                type="button"
                title="Edit Product"
                onClick={() => setOpen(true)}
              >
                <FaPen />
              </button>
            )}
          >
            <ProductForm data={row} />
          </SidebarDrawer>
          <button
            type="button"
            title="Delete Product"
            onClick={() => {
              setSelected(row);
              setIsopen(true);
            }}
          >
            <FaTrash color="#E70000" />
          </button>
        </div>
      ),
    },
  ];

  const handleClose = () => {
    setSelected(null);
    setIsopen(false);
  };

  if (deleteProduct?.isSuccess) {
    deleteProduct.reset();
    setTimeout(() => {
      handleClose();
    }, 500);
  }

  if (!isAdmin) return null;

  return (
    <div>
      <MenuLayout
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        setStockFilter={setStockFilter}
        filterOption={filterOption}
      >
        <div>
          <Table
            headerClasses={"bg-transparent text-neutral-800"}
            columns={theader}
            data={filteredOrderCards}
            loading={allProducts.isPending}
            totalPages={totalPages}
            setPage={(page) => setFilterOption((fo) => ({ ...fo, page }))}
            page={filterOption.page}
          />
        </div>
      </MenuLayout>
      <DeleteModal
        isOpen={isOpen}
        setIsOpen={setIsopen}
        selected={selected}
        handleClose={handleClose}
        handleDelete={() => deleteProduct.mutate(selected?._id)}
        isLoading={deleteProduct?.isPending}
      />
    </div>
  );
}

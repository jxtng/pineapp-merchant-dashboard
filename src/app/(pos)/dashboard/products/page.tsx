"use client";

import { usePermissions } from "@/src/hooks/dashboardQueries/usePermissions";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react"; // Added useMemo
import { MenuLayout } from "@/src/components/layouts/menuLayout";
import DeleteModal from "@/src/components/modals/DeleteModal";
import Table from "@/src/components/table/Table";
import useProductQuesries, {
  useProducts,
} from "@/src/hooks/dashboardQueries/productQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useSetAtom } from "jotai";
import Image from "next/image";
import { useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
// import Pagination from "@/src/components/table/Pagination";
import { Pagination } from "@mui/material";

export default function UnifiedProductsPage() {
  const { currentUserPermissions } = usePermissions();
  const router = useRouter();
  const isAdmin = currentUserPermissions?.products === true;

  useEffect(() => {
    if (!isAdmin) {
      router.push("/dashboard");
    }
  }, [isAdmin, router]);

  const [filterOption, setFilterOption] = useState("all");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [stockFilter, setStockFilter] = useState("all");
  const { deleteProduct } = useProductQuesries();

  const [productPage, setProductPage] = useState(1);
  const allProducts = useProducts({ page: productPage });

  const totalPages =
    Math.ceil(allProducts.data?.meta.total / allProducts.data?.meta.limit) || 0;

  const [isOpen, setIsopen] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);
  const setOpensideBar = useSetAtom(sidebarOptionAtom);

  const uniqueSubCategories = useMemo(() => {
    if (!allProducts?.data?.products) {
      return [];
    }
    const subCategoriesSet = new Set<string>();
    allProducts.data.products.forEach((product: any) => {
      if (product.sub_category && Array.isArray(product.sub_category)) {
        product.sub_category.forEach((sc: any) => {
          if (sc && typeof sc.name === "string") {
            subCategoriesSet.add(sc.name);
          }
        });
      }
    });

    return Array.from(subCategoriesSet);
  }, [allProducts?.data?.products]);

  const filteredOrderCards = allProducts?.data?.products?.filter(
    (list: any) => {
      const matchesStatus =
        filterOption === "all" ||
        filterOption === "" ||
        (list.sub_category &&
          list.sub_category.some((item: any) => item.name === filterOption));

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

      return matchesStatus && matchesSearch && matchesStock;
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
          <button
            type="button"
            title="Edit Product"
            onClick={() => {
              setSelected(row);
              setOpensideBar(true);
            }}
          >
            <FaPen />
          </button>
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

  const handleRowSelect = (selectedRows: any[]) => {
    // console.log("Selected rows:", selectedRows);
  };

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
        newMenu={true}
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        setStockFilter={setStockFilter}
        filterOption={filterOption}
        subCategoriesList={uniqueSubCategories}
        selected={selected}
        setSelected={setSelected}
      >
        <div>
          <Table
            headerClasses={"bg-transparent text-neutral-800"}
            columns={theader}
            data={filteredOrderCards}
            selectableRows
            handleRowSelect={handleRowSelect}
          />
          {totalPages > 1 && (
            <Pagination
              className="w-fit mx-auto my-4"
              page={productPage}
              count={totalPages}
              onChange={(e, value) => setProductPage(value)}
            />
          )}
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

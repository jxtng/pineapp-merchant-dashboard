"use client";

import { usePermissions } from "@/hooks/dashboardQueries/usePermissions";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ProductPage } from "@/features/products/components/ProductPage";

export default function UnifiedProductsPage() {
  const { currentUserPermissions } = usePermissions();
  const router = useRouter();
  const isAdmin = currentUserPermissions?.products === true;

  useEffect(() => {
    if (!isAdmin) {
      router.push("/dashboard");
    }
  }, [isAdmin, router]);

  // const filteredOrderCards = allProducts?.data?.products?.filter(
  //   (list: any) => {
  //     const matchesStock =
  //       stockFilter === "all" ||
  //       (stockFilter === "in_stock" && list.inventory > 10) ||
  //       (stockFilter === "low_stock" &&
  //         list.inventory <= 10 &&
  //         list.inventory > 0) ||
  //       (stockFilter === "out_of_stock" && list.inventory === 0);

  //     return matchesStock;
  //   },
  // );

  if (!isAdmin) return null;

  return (
    <div>
      <ProductPage />
    </div>
  );
}

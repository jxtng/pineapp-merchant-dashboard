"use client";

"use client";
import { useEffect } from "react";
import { useMerchantProfile } from "@/src/hooks/dashboardQueries/useSettings";
import { setThemeHue } from "@/src/utils/theme.utils";

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { merchantDetails } = useMerchantProfile();

  useEffect(() => {
    const primaryColor = merchantDetails.data?.merchant?.primary_color;
    if (primaryColor) {
      setThemeHue(primaryColor);
      console.log("Updated the theme primary color");
    }
  }, [merchantDetails.data?.merchant?.primary_color]);

  return <>{children}</>;
};

export default ThemeProvider;

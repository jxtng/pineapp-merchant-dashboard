import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useAtom } from "jotai";
import { PrimaryInput } from "../inputs/input";
import { useSubscribeLogistics } from "@/src/hooks/dashboardQueries/useSettings";
import { useGetMerchantDetails } from "@/src/hooks/dashboardQueries/useMerchant";
import { notify } from "@/src/utils/function";

type Props = {
  companyDetails: {
    _id: string;
    name: string;
    address: string;
    business_phone: string;
    business_email: string;
    service_coverage: string;
  };
};

function LogisticsSignupCard({ companyDetails }: Props) {
  const [openSideBar, setOpenSideBar] = useAtom(sidebarOptionAtom);
  const { data: merchantDetails } = useGetMerchantDetails();
  const { mutate: subscribeLogistics, isPending } = useSubscribeLogistics();

  const handleSubscribe = () => {
    if (!merchantDetails?.merchant._id || !companyDetails._id) {
      notify("Merchant ID or Logistics ID is missing", { type: "error" });
      return;
    }

    subscribeLogistics(
      {
        merchantId: merchantDetails.merchant._id,
        logisticsId: companyDetails._id,
      },
      {
        onSuccess: () => {
          setOpenSideBar(false);
        },
        onError: () => {
          setOpenSideBar(false);
        },
      }
    );
  };

  return (
    <div className="flex flex-col gap-2 space-y-3">
      <PrimaryInput
        name="businessName"
        label="Company Name"
        value={companyDetails.name}
        disabled
      />
      <PrimaryInput
        name="address"
        label="Company Address"
        value={companyDetails.address}
        disabled
      />
      <PrimaryInput
        name="contact"
        label="Phone Number"
        value={companyDetails.business_phone}
        disabled
      />
      <PrimaryInput
        name="email"
        label="Email Address"
        value={companyDetails.business_email}
        disabled
      />
      <PrimaryInput
        name="coverage"
        label="Service Coverage"
        value={companyDetails.service_coverage}
        disabled
      />

      <div className="flex justify-end items-center gap-4 mt-[20px]">
        <button
          type="button"
          onClick={() => setOpenSideBar(!openSideBar)}
          className="text-neutral-800 text-[16px] font-medium leading-[24px]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubscribe}
          className="bg-primary w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-medium leading-[24px]"
          disabled={isPending}
        >
          {isPending ? "Subscribing..." : "Subscribe"}
        </button>
      </div>
    </div>
  );
}

export default LogisticsSignupCard;

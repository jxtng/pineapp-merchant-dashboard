"use client";

import { PrimaryButton } from "@/src/components/button/button";
import useStaff, {
  useSingleStaff,
} from "@/src/hooks/dashboardQueries/staffQueries";
import { addCommasToNumber } from "@/src/utils/function";
import Image from "next/image";
import { useParams, usePathname, useRouter } from "next/navigation";
import Spinner from "../../spinner";
import Modal, { useModal } from "../../modals/modal";
import { CgDanger } from "react-icons/cg";
import SidebarOptions from "../../layouts/sidebarOptions";
import NewStaffCard from "./newStaffCard";
import { useSetAtom } from "jotai";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";

const StaffDetails = () => {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const setOpenSidebar = useSetAtom(sidebarOptionAtom);
  const { isOpen, closeModal, openModal } = useModal();

  const { staffActiveStatus } = useStaff();
  const {
    singleStaff: { data, isError, isLoading, error },
  } = useSingleStaff(params?.staffId as string);

  const { deleteStaff } = useStaff();

  if (deleteStaff?.isSuccess) {
    closeModal();
    const path = pathname.split(params?.staffId as string);
    router.push(path[0]);
  }

  return (
    <article>
      {isLoading ? (
        <>
          <Spinner />
          <span className="sr-only">'Loading...'</span>
        </>
      ) : isError ? (
        <>{error?.message}</>
      ) : (
        <section className="grid gap-5 font-poppins">
          <div className="space-y-8">
            <h2 className="font-medium text-[1.5625rem]">Profile image</h2>

            <div className="flex flex-col gap-4 items-center w-fit">
              <div className="aspect-square w-[9.375rem] md:w-[15.625rem] xxl:w-[20.8125rem] relative rounded-full overflow-hidden border border-mid-green">
                {data?.staff?.user?.image ? (
                  <Image
                    src={data?.staff?.user?.image}
                    alt={data?.staff?.user?.name}
                    width={300}
                    height={300}
                    className="size-full object-cover"
                  />
                ) : (
                  <div className="size-full bg-white border-mid-green/80 grid place-items-center">
                    <span className="text-primary-black text-4xl md:text-6xl">
                      {data?.staff?.user?.name
                        ?.split(" ")
                        .map((name: any[]) => name[0])
                        .join("")}
                    </span>
                  </div>
                )}
              </div>

              {/* <button
                type="button"
                className="text-mid-green text-sm underline hover:no-underline"
              >
                Change Profile Picture
              </button> */}

              <div className="space-y-4 mt-4">
                {/* <PrimaryButton onClick={() => setOpenSidebar(true)}>
                Edit profile
                </PrimaryButton> */}
                {/* <PrimaryButton onClick={openModal} variant="red">
                Delete profile
                </PrimaryButton> */}
                <PrimaryButton
                  variant="transparent"
                  className="max-w-60"
                  onClick={() => {
                    staffActiveStatus?.mutateAsync({
                      staffId: params?.staffId as string,
                      isActive: !data?.staff?.is_active,
                    });
                  }}
                >
                  {data?.staff?.is_active
                    ? "Dismiss Staff"
                    : "Reactivate Staff"}
                </PrimaryButton>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-[1.5625rem] pt-4">
              <h2 className="font-medium text-[1.5625rem]">
                Employee Personal Details
              </h2>

              <div className="bg-[#008B4D0A] border border-mid-green rounded-[0.625rem] grid sm:grid-cols-2 gap-5 p-[1.5625rem]">
                <TextItem title="Full Name" content={data?.staff?.user?.name} />
                <TextItem title="Email" content={data?.staff?.user?.email} />
                <TextItem
                  title="Phone number"
                  content={data?.staff?.user?.phone_number}
                />
                <TextItem
                  title="Date of birth"
                  content={data?.staff?.user?.age}
                />
                <TextItem
                  title="Address"
                  content={data?.staff?.user?.address}
                />
              </div>
            </div>

            <div className="space-y-[1.5625rem]">
              <h2 className="font-medium text-[1.5625rem]">
                Employee Job Details
              </h2>
              <div className="bg-[#008B4D0A] border border-mid-green rounded-[0.625rem] grid grid-cols-2 auto-cols-max gap-5 p-[1.5625rem]">
                <TextItem
                  title="Role"
                  content={
                    data?.staff?.role.charAt(0).toUpperCase() +
                    data?.staff?.role.slice(1).toLowerCase()
                  }
                />
                <TextItem
                  title="Shift Start Day"
                  content={data?.staff?.merchant?.work_period?.day_from}
                />
                <TextItem
                  title="Shift End Day"
                  content={data?.staff?.merchant?.work_period?.day_to}
                />
                <TextItem
                  title="Shift Start Timing"
                  content={data?.staff?.merchant?.work_period?.open_time}
                />
                <TextItem
                  title="Shift End Timing"
                  content={data?.staff?.merchant?.work_period?.close_time}
                />
              </div>
            </div>

            <div className="space-y-[1.5625rem]">
              <h2 className="font-medium text-[1.5625rem]">Salary Details</h2>
              <div className="bg-[#008B4D0A] border border-mid-green rounded-[0.625rem] grid grid-cols-2 auto-cols-max gap-5 p-[1.5625rem]">
                <TextItem
                  title="Account Number"
                  content={
                    data?.staff?.account_details?.account_number || "Not set"
                  }
                />
                <TextItem
                  title="Account Name"
                  content={
                    data?.staff?.account_details?.account_name || "Not set"
                  }
                />
                <TextItem
                  title="Basic Salary"
                  content={`₦${addCommasToNumber(data?.staff?.salary?.basic)}`}
                />
                <TextItem
                  title="PAYE"
                  content={`₦${addCommasToNumber(data?.staff?.salary?.paye)}`}
                />
                <TextItem
                  title="Net Salary"
                  content={`₦${addCommasToNumber(
                    data?.staff?.salary?.basic - data?.staff?.salary?.paye
                  )}`}
                />
                <TextItem
                  title="Bank Name"
                  content={
                    data?.staff?.account_details?.bank?.name || "Not set"
                  }
                />
              </div>
            </div>
          </div>
        </section>
      )}

      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-lg">
        <CgDanger size={"2x"} className="w-12 h-12 mx-auto text-red-500" />
        <div className="min-h-[20vh] grid place-items-center">
          <p>
            Are you sure you want to delete{" "}
            <span className="text-mid-green font-medium">
              {data?.staff?.user?.name}
            </span>
            ?
          </p>
          <div className="flex gap-4 max-sm:flex-col max-sm:mt-5">
            <PrimaryButton
              onClick={closeModal}
              disabled={deleteStaff?.isPending}
            >
              No, Cancel
            </PrimaryButton>
            <PrimaryButton
              onClick={() => deleteStaff.mutate(data?.staff._id)}
              variant="red"
              disabled={deleteStaff?.isPending}
            >
              {deleteStaff?.isPending ? <Spinner /> : "Yes, Delete"}
            </PrimaryButton>
          </div>
        </div>
      </Modal>

      <SidebarOptions title={"Edit Staff Details"}>
        <NewStaffCard data={data} />
      </SidebarOptions>
    </article>
  );
};

export default StaffDetails;
const TextItem = ({ title, content }: { title: string; content: string }) => {
  return (
    <div className="flex flex-col font-poppins">
      <p className="font-medium text-mid-green text-sm">{title}</p>
      <p className="font-light text-[#333333]">{content}</p>
    </div>
  );
};

"use client";

import { PrimaryButton } from "@/components/button/button";
import useStaff, {
  useSingleStaff,
} from "@/hooks/dashboardQueries/staffQueries";
import { addCommasToNumber } from "@/lib/utils";
import Image from "next/image";
import { useParams, usePathname, useRouter } from "next/navigation";
import LegacySpinner from "../../spinner";
import Modal, { useModal } from "../../modals/modal";
import { CgDanger } from "react-icons/cg";
import SidebarOptions from "../../layouts/sidebarOptions";
import NewStaffCard from "./newStaffCard";
import { useSetAtom } from "jotai";
import { sidebarOptionAtom } from "@/store/uiAtoms";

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
          <LegacySpinner />
          <span className="sr-only">'Loading...'</span>
        </>
      ) : isError ? (
        <>{error?.message}</>
      ) : (
        <section className="grid gap-5 font-poppins">
          <div className="space-y-8">
            <h2 className="text-[1.5625rem] font-medium">Profile image</h2>

            <div className="flex w-fit flex-col items-center gap-4">
              <div className="relative aspect-square w-37.5 overflow-hidden rounded-full border border-primary md:w-62.5 xl:w-83.25">
                {data?.staff?.image ? (
                  <Image
                    src={data?.staff?.image}
                    alt={data?.staff?.name}
                    width={300}
                    height={300}
                    className="size-full object-cover"
                  />
                ) : (
                  <div className="grid size-full place-items-center border-primary/80 bg-white">
                    <span className="text-4xl text-neutral-800 md:text-6xl">
                      {data?.staff?.name
                        ?.split(" ")
                        .map((name: any[]) => name[0])
                        .join("")}
                    </span>
                  </div>
                )}
              </div>

              {/* <button
                type="button"
                className="text-primary text-sm underline hover:no-underline"
              >
                Change Profile Picture
              </button> */}

              <div className="mt-4 space-y-4">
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
            <div className="space-y-6.25 pt-4">
              <h2 className="text-[1.5625rem] font-medium">
                Employee Personal Details
              </h2>

              <div className="grid gap-5 rounded-[0.625rem] border border-primary bg-[#008B4D0A] p-6.25 sm:grid-cols-2">
                <TextItem title="Full Name" content={data?.staff?.name} />
                <TextItem title="Email" content={data?.staff?.email} />
                <TextItem
                  title="Phone number"
                  content={data?.staff?.phone_number}
                />
                <TextItem title="Date of birth" content={data?.staff?.age} />
                <TextItem title="Address" content={data?.staff?.address} />
              </div>
            </div>

            <div className="space-y-6.25">
              <h2 className="text-[1.5625rem] font-medium">
                Employee Job Details
              </h2>
              <div className="grid auto-cols-max grid-cols-2 gap-5 rounded-[0.625rem] border border-primary bg-[#008B4D0A] p-6.25">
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

            <div className="space-y-6.25">
              <h2 className="text-[1.5625rem] font-medium">Salary Details</h2>
              <div className="grid auto-cols-max grid-cols-2 gap-5 rounded-[0.625rem] border border-primary bg-[#008B4D0A] p-6.25">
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
                    data?.staff?.salary?.basic - data?.staff?.salary?.paye,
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
        <CgDanger size={"2x"} className="mx-auto h-12 w-12 text-red-500" />
        <div className="grid min-h-[20vh] place-items-center">
          <p>
            Are you sure you want to delete{" "}
            <span className="font-medium text-primary">
              {data?.staff?.name}
            </span>
            ?
          </p>
          <div className="flex gap-4 max-sm:mt-5 max-sm:flex-col">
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
              {deleteStaff?.isPending ? <LegacySpinner /> : "Yes, Delete"}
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
      <p className="text-sm font-medium text-primary">{title}</p>
      <p className="font-light text-neutral-800">{content}</p>
    </div>
  );
};

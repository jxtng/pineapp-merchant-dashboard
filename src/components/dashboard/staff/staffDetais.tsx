"use client";

import img from "@/src/assets/user.jpeg";
import { PrimaryButton } from "@/src/components/button/button";
import { useSingleStaff } from "@/src/hooks/dashboardQueries/staffQueries";
import Image from "next/image";
import { useParams } from "next/navigation";

const StaffDetails = () => {
  const params = useParams();
  const { singleStaff } = useSingleStaff(params?.staffId as string);
  return (
    <article>
      {singleStaff.isLoading ? (
        "Loading..."
      ) : (
        <section className="grid md:grid-cols-3 gap-5 font-poppins">
          <div>
            <h2 className="font-medium text-[1.5625rem]">Profile image</h2>
            <div>
              <div className="aspect-square w-[9.375rem] md:w-[15.625rem] xxl:w-[20.8125rem] relative rounded-full overflow-hidden border border-[#008B4D]">
                <Image
                  src={img}
                  alt={singleStaff?.data?.name}
                  className="w-full object-cover absolute top-1/3 -translate-y-1/2"
                />
              </div>
              <button className="text-[#008B4D] font-medium text-sm">
                <span className="underline">Change Profile Picture</span>
              </button>
            </div>
            <div className="space-y-4 mt-4">
              <PrimaryButton>Edit profile</PrimaryButton>
              <PrimaryButton variant="red">Delete profile</PrimaryButton>
            </div>
          </div>
          <div className="md:col-span-2 space-y-10">
            <div className="space-y-[1.5625rem]">
              <h2 className="font-medium text-[1.5625rem]">
                Employee Personal Details
              </h2>
              <div className="bg-[#008B4D0A] border border-[#008B4D] rounded-[0.625rem] grid sm:grid-cols-2 gap-5 p-[1.5625rem]">
                <TextItem title="Full Name" content={singleStaff?.data?.name} />
                <TextItem title="Email" content={singleStaff?.data?.email} />
                <TextItem
                  title="Phone number"
                  content={singleStaff?.data?.phone}
                />
                <TextItem title="Date of birth" content="10-May-2024" />
                <TextItem
                  title="Address"
                  content="House 15 New Maitama -Kaura Street Abuja"
                />
              </div>
            </div>
            <div className="space-y-[1.5625rem]">
              <h2 className="font-medium text-[1.5625rem]">
                Employee Job Details
              </h2>
              <div className="bg-[#008B4D0A] border border-[#008B4D] rounded-[0.625rem] grid grid-cols-2 auto-cols-max gap-5 p-[1.5625rem]">
                <TextItem title="Role" content={singleStaff?.data?.position} />
                <TextItem title="Salary" content={singleStaff?.data?.salary} />
                <TextItem title="Shift Start Day" content="Monday" />
                <TextItem title="Shift End Day" content="Sunday" />
                <TextItem title="Shift Start Timing" content="6am" />
                <TextItem title="Shift End Timing" content="9pm" />
              </div>
            </div>
          </div>
        </section>
      )}
    </article>
  );
};

export default StaffDetails;
const TextItem = ({ title, content }: { title: string; content: string }) => {
  return (
    <div className="flex flex-col font-poppins">
      <p className="font-medium text-[#008B4D] text-sm">{title}</p>
      <p className="font-light text-[#333333]">{content}</p>
    </div>
  );
};

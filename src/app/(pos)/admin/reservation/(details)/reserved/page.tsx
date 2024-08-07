import reserverImg from "@/src/assets/dashboardIcons/reserved.svg";
import { PrimaryButton } from "@/src/components/button/button";
import Table from "@/src/components/table/Table";
import TCell from "@/src/components/table/TCell";
import Thead from "@/src/components/table/Thead";
import Image from "next/image";

function Reserved() {
  return (
    <div className="flex flex-col w-full items-start">
      <div className="w-full flex items-center justify-center">
        <Image src={reserverImg} alt={"reservation"} className="w-full" />
      </div>
      <div className="w-full my-3">
        <p className="text-[25px] font-[500] leading-[35.7px] text-[#333333] font-manrope ">
          Reservation Details
        </p>
        <Table
          tbodyClasses="divide-none"
          tableClasses="divide-none bg-[#008B4D]/[4%] p-2 overflow-auto no-scrollbar rounded-[10px]"
          headerClasses={"bg-transparent  text-green"}
          headColumns={reservation_theader?.map((item) => (
            <Thead
              className="text-[14px] leading-[21px] font-[500] text-[#008B4D]"
              key={item}
              text={item}
            />
          ))}
          rows={reservation_?.map((items, i) => (
            <tr key={i}>
              <TCell>
                <p className="text-[14px] font-[700] leading-[24px]">{i + 1}</p>
              </TCell>
              <TCell>
                <p className="text-[14px] font-[400] leading-[24px]">
                  {items.Max_number}
                </p>
              </TCell>

              <TCell>
                <p className="text-[14px] font-[400] leading-[24px]">
                  {items.date}
                </p>
              </TCell>
              <TCell>
                <p className="text-[14px] font-[400] leading-[24px]">
                  {items.time}
                </p>
              </TCell>
              <TCell>
                <p className="text-[14px] font-[400] leading-[24px]">
                  {items.deposite_fee}
                </p>
              </TCell>
              <TCell>
                <p className="text-[14px] font-[400] leading-[24px]">
                  {items.status}
                </p>
              </TCell>
            </tr>
          ))}
        />
      </div>
      <div className="w-full my-3">
        <p className="text-[25px] font-[500] leading-[35.7px] text-[#333333] font-manrope ">
          Customer Details
        </p>
        <Table
          tbodyClasses="divide-none"
          tableClasses="divide-none border-[1px] border-[#008B4D]/[4%] bg-[#008B4D]/[4%] p-2 overflow-auto no-scrollbar rounded-[10px]"
          headerClasses={"bg-transparent  text-green"}
          headColumns={customer_thead?.map((item) => (
            <Thead
              className="text-[14px] leading-[21px] font-[500] text-[#008B4D]"
              key={item}
              text={item}
            />
          ))}
          rows={customer_details?.map((items, i) => (
            <tr key={i}>
              <TCell>
                <p className="text-[14px] font-[700] leading-[24px]">
                  {items.title}
                </p>
              </TCell>
              <TCell>
                <p className="text-[14px] font-[400] leading-[24px]">
                  {items.fullName}
                </p>
              </TCell>

              <TCell>
                <p className="text-[14px] font-[400] leading-[24px]">
                  {items.phone_no}
                </p>
              </TCell>
              <TCell>
                <p className="text-[14px] font-[400] leading-[24px]">
                  {items.email}
                </p>
              </TCell>
              <TCell>
                <p className="text-[14px] font-[400] leading-[24px]">
                  {items.card_id}
                </p>
              </TCell>
            </tr>
          ))}
        />
      </div>
      <div className="w-full mt-3  ">
        <p className="text-[25px] font-[500] leading-[35.7px] text-[#333333] font-manrope ">
          Additional Information
        </p>
        <div className="bg-[#008B4D]/[4%] py-4 px-3 overflow-auto no-scrollbar rounded-[10px] w-full h-auto border-[1px] border-[#008B4D]/[4%]">
          {additional_info?.map((info, i) => (
            <div className="w-full h-auto gap-3 my-3" key={i}>
              <p className="text-[14px] leading-[21px] font-[500] text-[#008B4D]">
                {info.title}
              </p>
              <p className="text-[#292C2D] text-[14px] leading-[21px] font-[300]">
                {info.text}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-end my-4  justify-end w-full">
        <div className="flex gap-3  items-end w-fit h-auto">
          <button className="underline whitespace-nowrap">
            Cancel Reservation
          </button>
          <PrimaryButton
            className="w-fit lg:h-[3.5rem] h-[3rem] "
            width="fit"
            variant="transparent"
          >
            Change Table/Room
          </PrimaryButton>
          <PrimaryButton width="fit lg:h-[3.5rem] h-[3rem]">
            Checkout
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}

export default Reserved;

const reservation_theader = [
  "Table number",
  "Max number",
  "reservation date",
  "reservation time",
  "deposite fee",
  "status",
];
const reservation_ = [
  {
    Max_number: 4,
    date: "28. 03. 2024",
    time: "03 : 18 PM",
    deposite_fee: "#12,000",
    status: "Confirmed",
  },
  {
    Max_number: 4,
    date: "28. 03. 2024",
    time: "03 : 18 PM",
    deposite_fee: "#12,000",
    status: "Confirmed",
  },
  {
    Max_number: 4,
    date: "28. 03. 2024",
    time: "03 : 18 PM",
    deposite_fee: "#12,000",
    status: "Confirmed",
  },
];
const customer_thead = [
  "title",
  "Full name",
  "Phone number",
  "Email address",
  "Card id",
];

const customer_details = [
  {
    title: "Mr",
    fullName: "Alex Ikwere",
    phone_no: "+1234567890",
    email: "Ikwere@gmail.com",
    card_id: "Voters Card (1256 NIG)",
  },
];

const additional_info = [
  {
    title: "Third Party Booking for",
    text: "Mrs Starr ezedinobi",
  },
  {
    title: "Reservation Instruction",
    text: "I would want you to suprise her with Money Bouquet, also have the trumpet guy present to add melody to our wedding proposal reservation",
  },
];

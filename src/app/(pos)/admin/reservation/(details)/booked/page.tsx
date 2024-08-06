import reserverImg from "@/src/assets/dashboardIcons/reserved.svg";
import Table from "@/src/components/table/Table";
import TCell from "@/src/components/table/TCell";
import Thead from "@/src/components/table/Thead";
import Image from "next/image";
function Booked() {
  return (
    <div className="flex flex-col w-full items-start">
      <div className="w-full flex items-center justify-center">
        <Image src={reserverImg} alt={"reservation"} className="w-full" />
      </div>
      <div className="w-full">
        <p>Reservation Details</p>
        <Table
          tbodyClasses="divide-none"
          tableClasses="divide-none bg-[#008B4D]/[4%] p-2 overflow-auto no-scrollbar rounded-[10px]"
          headerClasses={"bg-transparent  text-green"}
          headColumns={reservation_theader?.map((item) => (
            <Thead key={item} text={item} />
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
    </div>
  );
}

export default Booked;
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
  "full name",
  "phone number",
  "email address",
  "card id",
];

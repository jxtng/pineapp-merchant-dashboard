import { PrimaryInput } from "@/src/components/inputs/input";
import PurchaseHistoryCard from "@/src/components/statCards/purchaseHistoryCard";

function PurchaseHistory() {
  return (
    <div>
      <PrimaryInput
        name="search"
        type="search"
        size="sm"
        placeholder="search"
        bg="bg-[#FFFFF0]"
      />
      {data.map((list, i) => (
        <PurchaseHistoryCard
          date={list.date}
          text2={list.text2}
          text={list.text}
          time={list.time}
          key={i}
        />
      ))}
    </div>
  );
}

export default PurchaseHistory;

const data = [
  {
    text: "Ntachi Osa - June 16-july 2024 Purchase Tax",
    text2: "#23,987,950",
    date: "07/04/24",
    time: "02:34pm",
  },
  {
    text: "Ntachi Osa - June 16-july 2024 Purchase Tax",
    text2: "#23,987,950",
    date: "07/04/24",
    time: "02:34pm",
  },
  {
    text: "Ntachi Osa - June 16-july 2024 Purchase Tax",
    text2: "#23,987,950",
    date: "07/04/24",
    time: "02:34pm",
  },
  {
    text: "Ntachi Osa - June 16-july 2024 Purchase Tax",
    text2: "#23,987,950",
    date: "07/04/24",
    time: "02:34pm",
  },
  {
    text: "Ntachi Osa - June 16-july 2024 Purchase Tax",
    text2: "#23,987,950",
    date: "07/04/24",
    time: "02:34pm",
  },
  {
    text: "Ntachi Osa - June 16-july 2024 Purchase Tax",
    text2: "#23,987,950",
    date: "07/04/24",
    time: "02:34pm",
  },
  {
    text: "Ntachi Osa - June 16-july 2024 Purchase Tax",
    text2: "#23,987,950",
    date: "07/04/24",
    time: "02:34pm",
  },
  {
    text: "Ntachi Osa - June 16-july 2024 Purchase Tax",
    text2: "#23,987,950",
    date: "07/04/24",
    time: "02:34pm",
  },
];

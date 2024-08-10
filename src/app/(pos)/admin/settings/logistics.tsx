import logistics1 from "@/src/assets/dashboardIcons/logistics1.png";
import logistics2 from "@/src/assets/dashboardIcons/logistics2.png";
import logistics3 from "@/src/assets/dashboardIcons/logistics3.png";
import logistics4 from "@/src/assets/dashboardIcons/logistics4.png";
import { PrimaryInput } from "@/src/components/inputs/input";
import LogisticsCard from "@/src/components/statCards/logisticsCard";

type Props = {};

export default function Logistics({}: Props) {
  return (
    <div className="w-full flex-col">
      <div className="items-center space-y-3 justify-center w-full">
        <p className="text-[25px] leading-[30px] font-[500] font-manrope text-center text-[#333333]">
          Verified Logistics Companies in Enugu State
        </p>
        <p className="text-center font-[400] text-[18px] font-manrope leadimg-[2p4x]">
          Our platform provides a curated list of top-tier logistics providers,
          empowering businesses to seamlessly deliver orders to customers. By
          offering a variety of options, we help you select the best fit for
          your business needs, ensuring timely and reliable deliveries that
          enhance customer satisfaction and build trust.
        </p>
        <PrimaryInput
          placeholder="Search"
          name="search"
          bg="border-[#008B4D]/[26%] bg-[#FFFFF0]"
          type="search"
        />
      </div>
      <div className="grid w-full my-5 grid-cols-3 gap-y-10 items-center justify-center">
        {cards?.map((card, i) => (
          <button key={i}>
            <LogisticsCard
              location={card.location}
              logo={card.logo}
              country={card.countryName}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

const cards = [
  {
    countryName: "Ogwugo!",
    location: "Agbani Road",
    logo: logistics1,
  },
  {
    countryName: "United Parcel Service",
    location: "Agbani Road",
    logo: logistics2,
  },
  {
    countryName: "United Parcel Service",
    location: "Agbani Road",
    logo: logistics4,
  },
  {
    countryName: "United Parcel Service",
    location: "Agbani Road",
    logo: logistics3,
  },
  {
    countryName: "United Parcel Service",
    location: "Agbani Road",
    logo: logistics2,
  },
  {
    countryName: "United Parcel Service",
    location: "Agbani Road",
    logo: logistics2,
  },
  {
    countryName: "United Parcel Service",
    location: "Agbani Road",
    logo: logistics4,
  },
  {
    countryName: "United Parcel Service",
    location: "Agbani Road",
    logo: logistics3,
  },
];

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import KPIsSection from './KPIsSection'; // Adjust path accordingly
import AIBotSummary from "./AIBotSumarry";


// Type for business info
interface BusinessInfo {
  name: string;
  industry: string;
  location: string;
  date: string;
}

// Type for card detail
interface CardDetail {
  title: string;
  content: string;
}

// Type for card data
interface Card {
  title: string;
  icon: string;
  details: CardDetail[];
}

const handleClick = () => {
  window.history.back();
}

const ViewResultPageComponent = () => {
  const router = useRouter();
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo | null>(null);
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/data/viewGeneratedResult.json");
      const data = await res.json();

      setBusinessInfo(data.businessInfo);
      setCards(data.cards);
    };

    fetchData();
  }, []);

  if (!businessInfo) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg text-gray-600">Generating AI analytics...</p>
      </div>
    );
  }

  return (
    <><span 
        className="flex-start text-[#D0342C] lg:text-xl md:text-md sm:text-sm w-[91px] cursor-pointer transition-all duration-300 transform hover:scale-105" 
        onClick={handleClick}>&lt; back
      </span>
      
      <div className="w-full flex flex-col items-center min-h-screen bg-[#EDFEF60D] p-6">
      {/* Title Section */}
      <div className="p-8 w-full max-w-6xl">
        <h1 className="font-[500] text-[24px] leading-[36px] tracking-[-0.005em] text-center">
          AI-Powered Business Insights for {businessInfo.name}
        </h1>
        <p className="font-[500] text-[16px] italic leading-[24px] text-center text-gray-600 mt-4">
          Date: {businessInfo.date}
        </p>
      </div>

      {/* Business Details Section */}
      <div className="bg-[#FCFCFC] mt-6 p-8 rounded-lg w-full max-w-6xl border border-[#008B4D21]">
        <div className="space-y-4">
          <p className="text-lg border border-[#008B4D21] bg-[#FFFFFF33] rounded-[100px] pt-[18px] pb-[18px] pr-[24px] pl-[24px]">
            Business Name: {businessInfo.name}
          </p>
          <p className="text-lg border border-[#008B4D21] bg-[#FFFFFF33] rounded-[100px] pt-[18px] pb-[18px] pr-[24px] pl-[24px]">
            Industry: {businessInfo.industry}
          </p>
          <p className="text-lg border border-[#008B4D21] bg-[#FFFFFF33] rounded-[100px] pt-[18px] pb-[18px] pr-[24px] pl-[24px]">
            Location: {businessInfo.location}
          </p>
        </div>
      </div>

      {/* Card Section:  */}
      <div className="grid grid-cols-2 gap-[30px] mt-10 w-full mx-auto">
        {cards.map((card, index) => (
          <div key={index} className="bg-[#FCFCFC] border border-[#008B4D3D] p-6 rounded-md">
            {/* Card Title */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">{card.title}</h3>
              <h3 className="rounded-full bg-[#008B4D] h-[36px] w-[36px] flex justify-center items-center">
                <img src={card.icon} alt="Card Icon" className="w-6 h-6" />
              </h3>

            </div>

            {/* Card Details */}
            <div className="space-y-4">
              {card.details.map((detail, idx) => (
                <div key={idx}>
                  <p className="text-lg font-semibold">{detail.title}</p>
                  <ul className="list-disc pl-5">
                    <li>{detail.content}</li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <KPIsSection />
      <AIBotSummary />


    </div></>
  );
};

export default ViewResultPageComponent;

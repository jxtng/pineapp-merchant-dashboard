import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // Correct use of useNavigation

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

const ViewResultPageComponent = () => {
  const router = useRouter();
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo | null>(null);
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    if (router) {
      const queryId = "sample-id"; // Replace with dynamic handling if router query is integrated
      console.log("Query ID:", queryId); // Optional logging for debugging

      // Fetching data from the viewGeneratedResult.json file
      const fetchData = async () => {
        const res = await fetch("/data/viewGeneratedResult.json");
        const data = await res.json();

        // Set the business information and card data
        setBusinessInfo(data.businessInfo);
        setCards(data.cards);
      };

      fetchData();
    }
  }, [router]);

  if (!businessInfo) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg text-gray-600">Generating AI analytics...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      {/* Title Section */}
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-6xl">
        <h1 className="text-3xl font-bold text-center mb-4">
          AI-Powered Business Insights for {businessInfo.name}
        </h1>
        <p className="text-center text-lg text-gray-600">Date: {businessInfo.date}</p>
      </div>

      {/* Business Details Section */}
      <div className="bg-white mt-6 p-8 rounded-lg shadow-md w-full max-w-6xl">
        <h2 className="text-2xl font-semibold mb-6">Business Details</h2>
        <div className="space-y-4">
          <p className="text-lg">
            <strong>Business Name:</strong> {businessInfo.name}
          </p>
          <p className="text-lg">
            <strong>Industry:</strong> {businessInfo.industry}
          </p>
          <p className="text-lg">
            <strong>Location:</strong> {businessInfo.location}
          </p>
        </div>
      </div>

      {/* Card Section: Two cards per row */}
      <div className="grid grid-cols-2 gap-6 mt-10 w-full max-w-6xl">
        {cards.map((card, index) => (
          <div
            key={index}
            className="w-[617px] h-[418px] bg-[#FCFCFC] border-[#008B4D3D] border-t-0 border-[#008B4D21] p-6 rounded-tl-[12px] opacity-100"
            style={{
              borderRadius: "12px 0px 0px 0px",
              gap: "30px",
            }}
          >
            {/* Card Title */}
            <div className="flex items-center mb-4">
              <span className={`mr-2 ${card.icon}`} /> {/* You can replace the icon class */}
              <h3 className="text-xl font-semibold">{card.title}</h3>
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

      {/* Navigation Button */}
      {/* <button
        onClick={() => router.push("/generativeAI/analyticsHistoryPage")}
        className="mt-6 px-6 py-2 border border-mid-green text-mid-green rounded-md hover:bg-mid-green hover:text-white transition duration-300"
      >
        Back to Analytics History
      </button> */}
    </div>
  );
};

export default ViewResultPageComponent;

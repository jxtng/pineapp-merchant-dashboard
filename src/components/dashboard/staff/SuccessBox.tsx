import { stIcons } from "@/src/assets/icons";
import confetti from "@/src/assets/confetti.svg";
import Image from "next/image";
import { useRouter } from "next/navigation";

const SuccessBox = ({
  closeModal,
  text,
  buttonText,
  goHome = true,
}: {
  closeModal: () => void;
  text?: string;
  buttonText?: string;
  goHome?: boolean;
}) => {
  const router = useRouter();
  return (
    <div>
      <div className="absolute top-0 left-0 right-0 h-[30vh] overflow-hidden">
        <Image
          src={confetti}
          alt="confetti"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative">
        <div className="w-max mx-auto">{stIcons["successSticker"]()}</div>
        <div className="text-center">
          <h2 className="mt-10 text-2xl font-bold text-[#18273B]">
            Transaction Successful
          </h2>
          <p className="md:text-2xl mt-6">
            {text ||
              "Salary Payment Have been made to 88 Staff, a total sum of ₦500,000"}
          </p>
          <button
            type="button"
            onClick={() => {
              closeModal();
              if (goHome) {
                router.push("/home");
              }
            }}
            className="inline-block hover:opacity-60 text-[#008B4D] mt-6 font-semibold text-lg pb-8"
          >
            {buttonText ?? "Back to Dashboard"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessBox;

import { useRouter } from 'next/navigation';
import { FaCheck } from 'react-icons/fa6';

const SuccessBox = ({ closeModal }: { closeModal: () => void }) => {
  const router = useRouter();
  return (
    <div>
      <div className="h-[6.5625rem] w-[6.5625rem] rounded-full grid place-items-center bg-[#2B9A23] text-white mx-auto mt-14">
        <FaCheck className="text-[2.1875rem]" />
      </div>
      <div className="text-center">
        <h2 className="mt-10 text-2xl font-bold text-[#2B9A23]">
          Transaction Successful
        </h2>
        <button
          onClick={() => {
            closeModal();
            router.push('/home');
          }}
          className="inline-block hover:opacity-60 text-[#D20606] mt-6 font-semibold text-lg pb-8"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default SuccessBox;

import Image from "next/image";
import EmptyImg from "@/src/assets/empty.png";

const Empty = () => {
  return (
    <div className="text-center space-y-5 w-full relative mx-auto py-20 bg-yellow/5">
      <Image src={EmptyImg} alt="EMpty icon" className="mx-auto size-20" />
      <p>No records found</p>
    </div>
  );
};

export default Empty;

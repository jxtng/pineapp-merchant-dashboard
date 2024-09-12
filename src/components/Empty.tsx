import Image from 'next/image';
import EmptyImg from '@/src/assets/empty.png';
const Empty = () => {
  return (
    <div className="text-center">
      <Image
        src={EmptyImg}
        alt="EMpty icon"
        className="mx-auto mb-4 max-w-[9.375rem]"
      />
      <p>No records found</p>
    </div>
  );
};

export default Empty;

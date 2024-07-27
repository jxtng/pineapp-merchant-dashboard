import { currentPageAtom } from '@/src/store/uiAtoms';
import { useAtom } from 'jotai';
import Image from 'next/image';
import userAvatar from '@/src/assets/dashboardIcons/user.svg';

const Header = () => {
  const [currentPage] = useAtom(currentPageAtom);
  return (
    <header className="fixed top-0 w-full h-[5rem] border-b border-[#00808066] bg-white z-10  pl-[6.25rem] md:pl-[7.5rem] xxl:pl-[12rem] flex justify-between items-center pr-[1.25rem]">
      <h2 className="font-bold">{currentPage}</h2>
      <div className="flex items-center gap-2 font-medium">
        <span>Edwin Amah</span>
        <div>
          <div className="h-[2.5rem] w-[2.8906rem] rounded-full bg-[#F3FCFC] grid place-items-center">
            <Image src={userAvatar} alt="user avatar" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

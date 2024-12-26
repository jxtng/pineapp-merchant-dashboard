'use client';
import logistics1 from '@/src/assets/dashboardIcons/logistics1.png';
import logistics2 from '@/src/assets/dashboardIcons/logistics2.png';
import logistics3 from '@/src/assets/dashboardIcons/logistics3.png';
import logistics4 from '@/src/assets/dashboardIcons/logistics4.png';
import { PrimaryInput } from '@/src/components/inputs/input';
import SidebarOptions from '@/src/components/layouts/sidebarOptions';
import LogisticsCard from '@/src/components/statCards/logisticsCard';
import LogisticsSignupCard from '@/src/components/updateCards.tsx/logisticsSignupCard';
import { useGetLogistics } from '@/src/hooks/dashboardQueries/useSettings';
import { sidebarOptionAtom } from '@/src/store/uiAtoms';
import { useAtom } from 'jotai';
import { ReactNode, useState } from 'react';
import Spinner from '../../spinner';
import { isEmpty } from 'lodash';
import Empty from '../../Empty';

type Props = {};

export default function Logistics({}: Props) {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [sidebarChildren, setSidebarChildren] = useState<ReactNode>(null);
  const [sidebarTitle, setSidebarTitle] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const logistics = useGetLogistics();

  console.log('Fetched logistics data:', logistics?.data?.logistics);
  return (
    <div className="w-full flex-col">
      <div className="items-center space-y-3 justify-center w-full">
        <p className="lg:text-[25px] md:text-[20px] text-base leading-[30px] font-[500] font-manrope text-center text-[#333333]">
          Verified Logistics Companies in Enugu State
        </p>
        <p className="text-center font-[400] md:text-[15px] text-sm lg:text-[18px] font-manrope leadimg-[2p4x]">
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
      <div className="flex items-center justify-center h-full w-full">
        <div className="w-full my-5 grid md:grid-cols-2  lg:grid-cols-3 lg:gap-x-2 gap-y-4 lg:gap-y-10 justify-center items-center">
          {logistics.isPending ? (
            <Spinner />
          ) /* : isEmpty(logistics?.data?.logistics) ? (
             <div className="md:col-span-2  lg:col-span-3">
              <Empty />
            </div>
          ) */: (
            cards?.map((card, i) => (
              <button
                onClick={() => {
                  setSidebarChildren(<LogisticsSignupCard companyName={card.companyName} />);
                  setSidebarTitle('Logistics Signup Details');
                  setOpensideBar(!opensideBar);
                }}
                key={i}
                className="flex  justify-center w-full "
              >
                <LogisticsCard
                  location={card.location}
                  logo={card.logo}
                  country={card.companyName}
                />
              </button>
            ))
          )}
        </div>
      </div>
      <SidebarOptions title={sidebarTitle}>{sidebarChildren}</SidebarOptions>
    </div>
  );
}

const cards = [
  {
    companyName: 'Ogwugo!',
    location: 'Agbani Road',
    logo: logistics1,
  },
  {
    companyName: 'United Parcel Service',
    location: 'Agbani Road',
    logo: logistics2,
  },
  {
    companyName: 'United Parcel Service',
    location: 'Agbani Road',
    logo: logistics4,
  },
  {
    companyName: 'United Parcel Service',
    location: 'Agbani Road',
    logo: logistics3,
  },
  {
    companyName: 'United Parcel Service',
    location: 'Agbani Road',
    logo: logistics2,
  },
  {
    companyName: 'United Parcel Service',
    location: 'Agbani Road',
    logo: logistics2,
  },
  {
    companyName: 'United Parcel Service',
    location: 'Agbani Road',
    logo: logistics4,
  },
  {
    companyName: 'United Parcel Service',
    location: 'Agbani Road',
    logo: logistics3,
  },
];

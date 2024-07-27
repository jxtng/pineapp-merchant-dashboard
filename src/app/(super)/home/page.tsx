'use client';

import { PrimaryButton } from '@/src/components/button/button';
import downloadIcon from '@/src/assets/dashboardIcons/download-circle.svg';
import { PrimaryInput } from '@/src/components/inputs/input';
import DashBoardLayout from '@/src/components/layouts/DashBoardLayout';
import Modal, { useModal } from '@/src/components/modals/modal';
import { ChairmanStatCard } from '@/src/components/statCards/card';

export default function Home() {
  const { isOpen, openModal, closeModal } = useModal();
  return (
    <>
      <section className="flex-col flex gap-3">
        <ChairmanStatCard
          size="md"
          tag="hello"
          currency="N"
          icon={downloadIcon}
          amount={200}
          date={12}
        />

        <button
          className="mt-4  px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
          onClick={openModal}
        >
          Open Modal
        </button>

        <Modal>
          <button
            className="mt-4 px-4 w-[70%] h-[70%] py-2 bg-red-500 text-black rounded hover:bg-red-700"
            onClick={closeModal}
          >
            Close Modal
          </button>
        </Modal>

        <PrimaryButton variant="green" size="sm">
          Button
        </PrimaryButton>
        <PrimaryButton variant="transparent" size="sm">
          Button
        </PrimaryButton>

        <PrimaryInput name="some" variant="plain" />
        <PrimaryInput name="thing" variant="coloured" />
        <PrimaryInput name="cool" variant="otpCode" />
      </section>
    </>
  );
}

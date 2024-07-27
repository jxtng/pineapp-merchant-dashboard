'use client';
import downloadIcon from '@/src/assets/dashboardIcons/download-circle.svg';
import { PrimaryButton } from '../components/button/button';
import { PrimaryInput } from '../components/inputs/input';
import Modal, { useModal } from '../components/modals/modal';
import { ChairmanStatCard } from '../components/statCards/card';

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
          className="mt-4  px-4 py-2 bg-blue  rounded hover:bg-blue-700"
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

import { bankList } from '@/src/utils/mockdata';
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
} from '@mui/material';
import { useFormik } from 'formik';
import { useState } from 'react';
import { PrimaryButton } from '../button/button';
import { FaAngleDown, FaAngleRight, FaCheck } from 'react-icons/fa6';
import Image from 'next/image';
import noResult from '@/src/assets/no-results.svg';
import Modal, { useModal } from '../modals/modal';

const PaymentForm = ({
  setActiveView,
}: {
  setActiveView: (x: string) => void;
}) => {
  const { openModal, closeModal } = useModal();

  const formik = useFormik({
    initialValues: {
      bank: '',
      accountNumber: '',
      accountName: '',
      amount: '',
    },
    onSubmit: (values) => {
      console.log(values);
      openModal();
    },
  });
  return (
    <article>
      <div className="mb-8">
        <h2 className="text-[#01002E] text-[2rem] leading-[2.625rem]">
          Credit Account
        </h2>
        <p className="flex items-center gap-1">
          <span className="text-xs font-semibold">Current Balance:</span>
          <span className="leading-4 font-extrabold text-[#2E8B57]">
            ₦85,048,055.000
          </span>
        </p>
      </div>
      <form className="space-y-6" onSubmit={formik.handleSubmit}>
        <FormControl sx={{ minWidth: '100%' }}>
          <InputLabel sx={{ backgroundColor: 'white' }}>Choose Bank</InputLabel>
          <Select
            id="demo-select-small"
            value={formik.values.bank}
            label="bank"
            name="bank"
            onChange={formik.handleChange}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            {bankList.map((bank) => (
              <MenuItem key={bank.value} value={bank.value}>
                {bank.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          sx={{ minWidth: '100%' }}
          required
          id="accountNumber"
          name="accountNumber"
          label="Account Number"
          onChange={formik.handleChange}
        />
        {formik.values.accountNumber && formik.values.bank && (
          <div className="border border-[#2E8B57] rounded text-[#2E8B57] p-2 max-w-max">
            Recipient Name: Enugu State Revenue Service
          </div>
        )}
        <TextField
          sx={{ minWidth: '100%' }}
          required
          id="amount"
          name="amount"
          label="Amount"
          onChange={formik.handleChange}
        />
        <PrimaryButton type="submit" variant="green">
          Proceed
        </PrimaryButton>
      </form>
      <section className="border border-[#E8E8E8] rounded-3xl divide-y divide-[#E8E8E8] py-6 mt-8">
        <div className="px-9">
          <div
            className="relative text-[0.8594rem] leading-[20.62px] w-max border border-[#5F7992] flex items-center
          h-6 px-2 text-[#5F7992] rounded-[0.4012rem] mt-4 font-medium"
          >
            <span className="pr-6 text-[0.625rem]">Month</span>
            <FaAngleDown className="absolute right-2 top-1/2 -translate-y-1/2" />
          </div>
          <div className="flex items-center justify-between py-4">
            <span className="text-lg text-[#01002E] font-bold">
              Transaction Details
            </span>

            <span className="text-base text-[#D20606] cursor-pointer flex gap-2 items-center">
              View all <FaAngleRight />
            </span>
          </div>
        </div>
        <div className="px-9 text-center">
          <div className="w-full max-w-[19.6925rem] overflow-hidden mx-auto mt-4">
            <Image
              src={noResult}
              alt="no result"
              className="w-full h-auto object-cover"
            />
          </div>

          <h3 className="text-sm font-semibold mt-6">No Transaction</h3>
          <p className="text-[#405F7D] text-xs mt-2.5">
            Ooops, there are no transactions yet.
          </p>
        </div>
      </section>
      <Modal
        onClose={() => {
          closeModal();
          setActiveView('wallet');
        }}
      >
        <div>
          <div className="h-[6.5625rem] w-[6.5625rem] rounded-full grid place-items-center bg-[#2B9A23] text-white mx-auto mt-14">
            <FaCheck className="text-[2.1875rem]" />
          </div>
        </div>
      </Modal>
    </article>
  );
};

export default PaymentForm;

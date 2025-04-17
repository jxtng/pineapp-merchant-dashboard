import * as React from "react";
import Dialog from "@mui/material/Dialog";
import DialogContentText from "@mui/material/DialogContentText";

import { PrimaryInput } from "../inputs/input";
import { PrimaryButton } from "../button/button";

const MIN_AMOUNT = 1000;
const MAX_AMOUNT = 999_999_999_999;

const FundWalletModal = ({
  onProceed,
}: {
  onProceed: (amount: number) => void;
}) => {
  const [open, setOpen] = React.useState(false);
  const [amount, setAmount] = React.useState("");
  const [error, setError] = React.useState("");

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setAmount("");
    setError("");
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAmount(value);
    const amountNumber = parseFloat(value);
    if (amountNumber > MAX_AMOUNT) {
      setError("Amount exceeds maximum limit");
    } else if (amountNumber < MIN_AMOUNT && !isNaN(amountNumber)) {
      setError(`Amount must be at least ${MIN_AMOUNT}`);
    } else {
      setError("");
    }
  };

  const isValid = () => {
    const amountNumber = parseFloat(amount);
    return (
      !isNaN(amountNumber) &&
      amountNumber >= MIN_AMOUNT &&
      amountNumber <= MAX_AMOUNT
    );
  };

  const handleSubmit = () => {
    if (isValid()) {
      const amountNumber = parseFloat(amount);
      onProceed(amountNumber);
      handleClose();
    }
  };

  return (
    <>
      <PrimaryButton
        variant="transparent"
        className="border-white text-white"
        onClick={handleClickOpen}
      >
        Fund Wallet →
      </PrimaryButton>

      <Dialog
        open={open}
        onClose={handleClose}
        className="*:font-manrope !rounded-full"
      >
        <div className="px-10 py-16 space-y-10">
          <div className="space-y-6">
            <h3 className="font-semibold text-3xl">Fund Wallet</h3>
            <DialogContentText>
              Input the amount to be funded.
            </DialogContentText>

            <PrimaryInput
              name="amount"
              placeholder="Input the amount to be funded"
              value={amount}
              onChange={handleAmountChange}
              error={error}
            />
          </div>

          <div className="flex gap-4">
            <PrimaryButton
              variant="transparent"
              onClick={handleClose}
              className="w-1/3"
            >
              Cancel
            </PrimaryButton>
            <PrimaryButton
              variant="mid-green"
              onClick={handleSubmit}
              type="submit"
              className="w-2/3"
              disabled={!isValid()}
            >
              Proceed
            </PrimaryButton>
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default FundWalletModal;

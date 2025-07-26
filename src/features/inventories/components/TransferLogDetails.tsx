import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type TransferLogDialogProps = React.ComponentProps<typeof Dialog>;

const TransferLogDetailsDialog: React.FC<TransferLogDialogProps> = ({
  children,
  ...props
}) => {
  return (
    <Dialog {...props}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="mx-auto max-w-md rounded-lg bg-white shadow-lg">
        <DialogHeader className="relative pb-4">
          <DialogTitle className="text-center text-lg font-medium text-gray-900">
            Restock Request from:
          </DialogTitle>
          <div className="text-center">
            <div className="font-semibold text-gray-900">Watson Joyce</div>
            <div className="text-sm text-gray-600">
              Department - Point of sales
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Dotted line separator */}
          <div className="border-t border-dotted border-gray-300"></div>

          {/* Product Details Section */}
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <span className="text-sm text-gray-600">Product name</span>
              <span className="text-sm font-medium text-gray-900">
                Chicken Burger
              </span>
            </div>

            <div className="flex items-start justify-between">
              <span className="text-sm text-gray-600">Product ID</span>
              <span className="text-sm font-medium text-gray-900">#309746</span>
            </div>

            <div className="flex items-start justify-between">
              <span className="text-sm text-gray-600">Quantity</span>
              <span className="text-sm font-medium text-gray-900">
                10 Packs
              </span>
            </div>

            <div className="flex items-start justify-between">
              <span className="text-sm text-gray-600">Date Needed</span>
              <span className="text-sm font-medium text-gray-900">
                23rd Sept, 2025
              </span>
            </div>

            <div className="flex items-start justify-between">
              <span className="text-sm text-gray-600">Reason for request</span>
              <span className="max-w-48 text-right text-sm font-medium text-gray-900">
                Running low on products for order requests.
              </span>
            </div>
          </div>

          {/* Dotted line separator */}
          <div className="border-t border-dotted border-gray-300"></div>

          {/* Request Info Section */}
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <span className="text-sm text-gray-600">Requested on</span>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">
                  22 July, 2025
                </div>
                <div className="text-sm text-gray-600">02:44PM</div>
              </div>
            </div>

            <div className="flex items-start justify-between">
              <span className="text-sm text-gray-600">Status</span>
              <span className="text-sm font-medium text-orange-500">
                Pending
              </span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TransferLogDetailsDialog;

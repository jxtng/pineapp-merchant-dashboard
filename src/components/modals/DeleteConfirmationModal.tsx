"use client";
import { useState, Fragment } from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import { PrimaryButton } from "../button/button";
import { TbAlertTriangle } from "react-icons/tb";
import Spinner from "../spinner";

interface DeleteConfirmationModalProps {
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  onCancel?: () => void;
  /** Return @type {true} to prevent the dialog from closing */
  onConfirm?: () => Promise<unknown> | boolean | void;
  title?: string;
  description?: string;
  isLoading?: boolean;
}

export default function DeleteConfirmationModal({
  isOpen: isControlledOpen,
  onOpenChange,
  onCancel,
  onConfirm,
  isLoading: isControlledLoading,
  title = "Are you sure you want to delete this?",
  description = "This action is irreversible",
}: DeleteConfirmationModalProps) {
  const [_isOpen, _setIsOpen] = useState(false);
  const [_isLoading, _setIsLoading] = useState(false);

  const isOpen = isControlledOpen || _isOpen;
  const setIsOpen = (newOpenState: boolean) => {
    onOpenChange?.(newOpenState);
    _setIsOpen(newOpenState);
  };

  const isLoading = isControlledLoading || _isLoading;

  return (
    <Fragment>
      <Dialog open={isOpen} onClose={setIsOpen}>
        <DialogContent className="flex gap-2">
          <TbAlertTriangle className="size-12 p-2 text-red-500 shrink-0 rounded-full bg-red-100" />
          <div>
            <DialogTitle className="p-0">{title}</DialogTitle>
            <DialogContentText>{description}</DialogContentText>
          </div>
        </DialogContent>
        <DialogActions className="p-4">
          <PrimaryButton
            variant="transparent"
            size="sm"
            onClick={() => {
              onCancel?.();
              setIsOpen(false);
            }}
            disabled={isLoading}
          >
            Cancel
          </PrimaryButton>
          <PrimaryButton
            variant="red"
            size="sm"
            onClick={async () => {
              _setIsLoading(true);
              const shouldStayOpen = await onConfirm?.();
              setIsOpen(!!shouldStayOpen);
              _setIsLoading(false);
            }}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Spinner size="size-4" color="text-red-500" />
                Deleting...
              </>
            ) : (
              "Delete"
            )}
          </PrimaryButton>
        </DialogActions>
      </Dialog>
    </Fragment>
  );
}

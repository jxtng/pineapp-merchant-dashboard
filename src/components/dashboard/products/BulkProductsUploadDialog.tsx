"use client";

import { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  FaUpload,
  FaFileExcel,
  FaFileCsv,
  FaCircleCheck,
  FaXmark,
} from "react-icons/fa6";
import { cn } from "@/lib/utils";
import useProductMutations from "@/features/products/product.api";
import toast from "react-hot-toast";

interface BulkProductsUploadDialogProps {
  render: (openDialog: () => void) => React.ReactNode;
}

export const BulkProductsUploadDialog = ({
  render,
}: BulkProductsUploadDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { uploadBulkProducts } = useProductMutations();

  const openDialog = () => setIsOpen(true);
  const closeDialog = () => {
    setIsOpen(false);
    setSelectedFile(null);
    setIsDragOver(false);
    setIsUploading(false);
  };

  const downloadTemplate = (format: "csv" | "excel") => {
    const templateUrl =
      format === "csv"
        ? "/data/bulk-products-template.csv"
        : "/data/bulk-products-template.xlsx";

    const a = document.createElement("a");
    a.href = templateUrl;
    a.download = `bulk-products-template.${format === "csv" ? "csv" : "xlsx"}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    toast.success(`${format.toUpperCase()} template downloaded successfully!`);
  };

  const handleFileSelect = (file: File) => {
    const allowedTypes = [
      "text/csv",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];

    if (
      !allowedTypes.includes(file.type) &&
      !file.name.endsWith(".csv") &&
      !file.name.endsWith(".xlsx") &&
      !file.name.endsWith(".xls")
    ) {
      toast.error("Please select a valid CSV or Excel file");
      return;
    }

    setSelectedFile(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.error("Please select a file first");
      return;
    }

    setIsUploading(true);
    try {
      await uploadBulkProducts.mutateWithToast(selectedFile);
      closeDialog();
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const removeSelectedFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <>
      {render(openDialog)}

      <Dialog open={isOpen} onOpenChange={closeDialog}>
        <DialogContent className="!max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">
              Upload Bulk Products
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
              <h3 className="mb-3 font-medium text-blue-900">Instructions:</h3>
              <ol className="list-inside list-decimal space-y-2 text-sm text-blue-800">
                <li>Download our template using the buttons below</li>
                <li>
                  Fill in your product information following the template format
                </li>
                <li>Make sure all required fields are completed</li>
                <li>Save your file and upload it using the upload section</li>
                <li>Supported formats: CSV, Excel (.xlsx, .xls)</li>
              </ol>
            </div>

            <div className="space-y-3">
              <h3 className="font-medium text-gray-900">Download Template:</h3>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadTemplate("csv")}
                  className="flex items-center gap-2"
                >
                  <FaFileCsv className="text-green-600" />
                  Download CSV Template
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadTemplate("excel")}
                  className="flex items-center gap-2"
                >
                  <FaFileExcel className="text-green-600" />
                  Download Excel Template
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-medium text-gray-900">Upload Your File:</h3>

              {!selectedFile ? (
                <div
                  className={cn(
                    "cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors",
                    isDragOver
                      ? "border-blue-400 bg-blue-50"
                      : "border-gray-300 hover:border-gray-400",
                  )}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <FaUpload className="mx-auto mb-3 text-2xl text-gray-400" />
                  <p className="mb-2 text-gray-600">
                    Drag and drop your file here, or click to browse
                  </p>
                  <p className="text-sm text-gray-500">
                    Supports CSV, Excel (.xlsx, .xls) files
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileInputChange}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FaCircleCheck className="text-green-500" />
                      <div>
                        <p className="font-medium text-gray-900">
                          {selectedFile.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={removeSelectedFile}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaXmark />
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 border-t pt-4">
              <Button
                variant="outline"
                onClick={closeDialog}
                disabled={isUploading}
              >
                Cancel
              </Button>
              <Button
                onClick={handleUpload}
                disabled={!selectedFile || isUploading}
                className="flex items-center gap-2"
              >
                {isUploading ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <FaUpload />
                    Upload Products
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

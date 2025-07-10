import * as React from "react";
import Dialog from "@mui/material/Dialog";
import Slide from "@mui/material/Slide";
import { TransitionProps } from "@mui/material/transitions";
import Papa from "papaparse";
import {
  NewProductInput,
  ParsedCsvBulkProduct,
} from "@/src/schemas/product.schema";
import { BulkProductsForm } from "./_BulkProductsForm";
import Spinner from "../../spinner";
import { useProductCategories } from "@/src/hooks/dashboardQueries/productQueries";
import { stringToProperty } from "@/src/utils/function";

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<unknown>;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export const BulkProductUploadDialog = ({
  children,
}: {
  children: (openDialog: React.MouseEventHandler) => React.ReactNode;
}) => {
  const [open, setOpen] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [parsedCsv, setParsedCsv] = React.useState<ParsedCsvBulkProduct | null>(
    null
  );

  const { data: { categories } = {} } = useProductCategories();

  const handleClickOpen = () => {
    fileInputRef.current?.click();
  };

  const processRawProduct = (_rawProduct: unknown, index: number) => {
    const product: Record<string, string | number | string[]> = {
      __index: index,
    };

    const rawProduct = _rawProduct as Record<string, string | number>;
    for (const field in rawProduct) {
      const fieldName = stringToProperty(field) as keyof NewProductInput;
      const fieldValue = rawProduct[field];

      if (fieldName === "category") {
        const category = categories?.find(
          (cat) => stringToProperty(cat.name) === fieldValue
        );
        product["category"] = [category?._id ?? categories?.[0]._id ?? ""];
        continue;
      }

      if (fieldName === "image") continue;

      product[fieldName] = rawProduct[field];
    }
    return product;
  };

  const handleCSVLoad = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length <= 0) return;

    setOpen(true);

    Papa.parse(files[0], {
      complete: (result) => {
        setParsedCsv({
          products: result.data.map(processRawProduct),
          fields:
            result.meta.fields?.map((field) => ({
              value: stringToProperty(field),
            })) ?? [],
        });
      },
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
    });

    e.target.value = "";
  };

  return (
    <React.Fragment>
      {children(handleClickOpen)}
      <input
        ref={fileInputRef}
        type="file"
        name="bulk-csv-upload"
        className="sr-only"
        accept=".csv"
        onChange={handleCSVLoad}
      />
      <Dialog
        open={open}
        TransitionComponent={Transition}
        sx={{
          ".MuiDialog-paper": {
            maxWidth: "calc(100vw - 1rem)",
            maxHeight: "calc(100vh - 1rem)",
            height: "100%",
            borderRadius: 1,
            p: "1rem",
          },
        }}
        fullScreen
        fullWidth
      >
        {parsedCsv ? (
          <BulkProductsForm
            {...parsedCsv}
            onCancel={() => {
              setOpen(false);
              setParsedCsv(null);
            }}
          />
        ) : (
          <div className="size-full flex justify-center items-center">
            <Spinner size="md:size-20 size-12" />
          </div>
        )}
      </Dialog>
    </React.Fragment>
  );
};

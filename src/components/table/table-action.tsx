import { Button } from "../ui/button";
import { Row } from "@tanstack/react-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";
import Link from "next/link";
import { FaEllipsisVertical } from "react-icons/fa6";

export interface ActionItem<TData = unknown> {
  label: React.ReactNode;
  onClick?: (row: Row<TData>) => void;
  href?: string | ((row: Row<TData>) => string);
  icon?: React.ReactNode;
  component?: React.FC<{
    row: Row<TData>;
  }>;
  className?: string;
}

export const TableAction = <TData = unknown,>({
  actionItems,
  row,
}: {
  actionItems: ActionItem<TData>[];
  row: Row<TData>;
}) => (
  <Dialog>
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <FaEllipsisVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {actionItems.map((item, index) => {
          let resolvedItem = (
            <DropdownMenuItem
              key={index}
              onClick={() => item.onClick?.(row)}
              className={item.className}
            >
              {item.icon}
              {item.label}
            </DropdownMenuItem>
          );

          if (item.href) {
            const href =
              typeof item.href === "function" ? item.href(row) : item.href;
            resolvedItem = (
              <Link key={index} href={href} rel="noopener noreferrer">
                {resolvedItem}
              </Link>
            );
          }

          if (item.component) {
            resolvedItem = (
              <DialogTrigger key={index} asChild>
                {resolvedItem}
              </DialogTrigger>
            );
          }

          return resolvedItem;
        })}
      </DropdownMenuContent>
      {actionItems.map((item, index) =>
        item.component ? (
          <DialogContent key={index}>
            <item.component row={row} />
          </DialogContent>
        ) : null,
      )}
    </DropdownMenu>
  </Dialog>
);

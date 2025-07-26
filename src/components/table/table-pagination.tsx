import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type TablePaginationProps = {
  page?: number;
  pageSize?: number;
  setPage?: (page: number) => void;
};

export function TablePagination({
  page = 1,
  pageSize = Infinity,
  setPage,
}: TablePaginationProps) {
  const pages = getPages(page, 5, [1, pageSize]);

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            disabled={page === 1}
            onClick={() => setPage?.(Math.max(1, pageSize - 1))}
          />
        </PaginationItem>

        {pages[0] !== 1 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}

        {pages.map((pageNumber) => (
          <PaginationItem key={pageNumber}>
            <PaginationLink
              isActive={page === pageNumber}
              onClick={() => setPage?.(pageNumber)}
            >
              {pageNumber}
            </PaginationLink>
          </PaginationItem>
        ))}

        {pages.at(-1) !== pageSize && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}

        <PaginationItem>
          <PaginationNext
            disabled={page === pageSize}
            onClick={() => setPage?.(Math.min(page + 1, pageSize))}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

function getPages(
  page: number,
  size: number,
  limit: [number, number] = [1, 5],
) {
  const pages = [page];
  const [leftLimit, rightLimit] = limit;

  for (let i = 1; i < size; i++) {
    const isLeftFull = pages[0] <= leftLimit;
    const isRightFull = pages.at(-1)! >= rightLimit;

    if (isLeftFull && isRightFull) break;

    if (isLeftFull && !isRightFull) {
      pages.push(pages.at(-1)! + 1);
      continue;
    }

    if (!isLeftFull && isRightFull) {
      pages.unshift(pages[0] - 1);
      continue;
    }

    if (i % 2 === 1) {
      pages.push(pages.at(-1)! + 1);
    } else {
      pages.unshift(pages[0] - 1);
    }
  }

  return pages;
}

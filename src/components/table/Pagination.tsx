import ReactPaginate from 'react-paginate';

const Pagination = ({
  page,
  setPage,
  totalPages,
}: {
  page: number;
  setPage: (x: number) => void;
  totalPages: number;
}) => {
  return (
    <ReactPaginate
      breakLabel="..."
      previousLabel={'Prev'}
      nextLabel={'Next'}
      forcePage={page}
      onPageChange={(e) => {
        console.log({ e });
        setPage(e.selected);
      }}
      pageRangeDisplayed={2}
      pageCount={totalPages}
      renderOnZeroPageCount={null}
      containerClassName={
        'flex items-center justify-center pt-8 gap-1.5 font-semibold'
      }
      previousLinkClassName={
        'h-8 min-w-8 bg-white rounded-lg px-2 flex items-center justify-center shadow'
      }
      pageLinkClassName={
        'h-8 min-w-8 bg-white active:bg-green rounded-lg px-2 flex items-center justify-center shadow text-[#333333] transition-all duration-300 ease-in-out'
      }
      nextLinkClassName={
        'h-8 min-w-8 bg-white rounded-lg px-2 flex items-center justify-center shadow'
      }
      disabledClassName={'text-[#CCCCCC]'}
      activeLinkClassName={'!bg-green !text-white'}
    />
  );
};

export default Pagination;

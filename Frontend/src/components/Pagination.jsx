import { Pagination } from "react-bootstrap";

export default function PaginationComponent({
  currentPage,
  totalPages,
  setCurrentPage,
}) {
  let items = [];

  for (let page = 1; page <= totalPages; page++) {
    items.push(
      <Pagination.Item
        key={page}
        active={page === currentPage}
        onClick={() =>
          setCurrentPage(page)
        }
      >
        {page}
      </Pagination.Item>
    );
  }

  return (
    <Pagination className="justify-content-center mt-4">
      {items}
    </Pagination>
  );
}
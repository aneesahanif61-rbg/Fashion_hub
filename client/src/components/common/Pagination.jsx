const Pagination = ({ page, pages, onPageChange }) => {
  // No need to show pagination for one page
  if (pages <= 1) return null;

  const numbers = Array.from({ length: pages }, (_, i) => i + 1);

  const buttonStyle = "rounded border px-3 py-1 text-sm";

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className={`${buttonStyle} border-gray-300 disabled:opacity-40`}
      >
        Previous
      </button>

      {numbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={`${buttonStyle} ${
            number === page
              ? "border-primary bg-primary text-white"
              : "border-gray-300 hover:bg-gold/20"
          }`}
        >
          {number}
        </button>
      ))}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === pages}
        className={`${buttonStyle} border-gray-300 disabled:opacity-40`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
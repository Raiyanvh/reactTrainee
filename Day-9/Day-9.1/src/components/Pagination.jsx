function Pagination({page, totalPage, onPageChange}) {
  if(totalPage <= 1){
    return null;
  }

  const pages = getPageNumbers(page, totalPage);

  return (
    <nav className="pagination">
      <button onClick={() => onPageChange(page - 1)} disabled={page === 1}>
        ← Previous
      </button>

      {pages.map((item, index) => (
        item === "..." ? (
          <span key={`dot-${index}`}>...</span>
        ) : (
          <button
            key={item}
            onClick={() => onPageChange(item)}
            className={item === page? "page": "btn-other"}
          >
            {item}
          </button>
        )
      ))}

      <button onClick={() => onPageChange(page + 1)} disabled={page === totalPage}>
        → Next
      </button>
    </nav>
  )
}

function getPageNumbers(page, total){
  if(total <= 14){
    return Array.from({length: total}, (_,i) => i + 1);
  }
  
  const pages = [1];
  const start = Math.max(2, page - 1); //  2
  const end = Math.min(total - 1, page + 1); // 4

  if(start > 2){
    pages.push("...");
  }


  for(let i = start; i <= end; i++){
    pages.push(i);
  }

  if(end < total - 1){
    pages.push("...");
  }

  pages.push(total);
  return pages;
}

export default Pagination
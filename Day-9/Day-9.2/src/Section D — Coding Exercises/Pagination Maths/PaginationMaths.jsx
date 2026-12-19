
const products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Mobile", "Tablet",
                "Headphones", "Camera", "Speaker", "Charger"];



function PaginationMaths(items, page, pageSize) {
  // Step 1: Calculate total items
  const totalItems = items.length;

  // Step 2: Validate page size
  if(!Number.isInteger(pageSize) || pageSize < 1){
    throw new Error("pageSize must be a positive integer");
  }

  // Step 3: Calculate total pages
  const totalPage = Math.max(1, Math.ceil(totalItems/ pageSize));
  // console.log(totalPage);

  // Step 4: Correct invalid page
  const currentPage = Math.min(
        Math.max(1, Math.floor(Number(page) || 1)), totalPage
  )
  // console.log(currentPage);

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize
  // console.log(startIndex);

  const paginatedItems = items.slice(startIndex, endIndex);
  // console.log(paginatedItems);



  return {
    items: paginatedItems,
    page: currentPage,
    totalPage,
    totalItems
  }
}

console.log(PaginationMaths(products, 2, 3));
// console.log(PaginationMaths(products, 2, 3));
// console.log(PaginationMaths(products, 3, 3));
// console.log(PaginationMaths(products, 4, 3));
// console.log(PaginationMaths(products, 0, 3));

export default PaginationMaths
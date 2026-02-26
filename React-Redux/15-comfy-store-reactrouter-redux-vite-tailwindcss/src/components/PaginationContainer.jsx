import { useLoaderData, useLocation, useNavigate } from "react-router-dom";

const PaginationContainer = () => {
  const { meta } = useLoaderData();
  //useLoaderData() returns one object the object is includes of {meta:{pagination:{}, ...}, params:{}, products:[{}, {}, ...]
  //const {page:1, pageSize:10, pageCount:3, total:22}=meta.pagination;
  const { page, pageCount, pageSize, total } = meta.pagination;
  const pages = Array.from({ length: pageCount }, (_, index) => {
    // return index // [0,1, 2]
    // return index+1 //[1, 2,3]
    return index + 1;
  });
  // console.log(pages); //[1, 2, 3]
  // console.log(useLocation());
  // useLocation() returns object in the object there is a {pathname: "/products", search:"?page=2"}
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const handlePageChange = (pageNumber) => {
    // console.log(pageNumber);3, 2, 1
    let searchParams = new URLSearchParams(search);
    // console.log(searchParams); //{size:1}
    searchParams.set("page", pageNumber);
    navigate(`${pathname}?${searchParams.toString()}`); //will be add in browser url like  "products?search=sathish&page=2"
    //or (both are working..)
    // navigate(`${pathname}?${searchParams}`)
    
  };
  if(pageCount < 2 ) return null;
  return (
    <div className="flex justify-end mt-16">
      <div className="join">
        <button
          className="btn btn-xs sm:btn-md join-item"
          onClick={() => {
            let prevPage = page - 1;
            if (prevPage < 1) prevPage = pageCount;
            handlePageChange(prevPage);
          }}
        >
          Prev
        </button>
        {pages.map((pageNumber) => {
          return (
            <button
              className={`btn btn-xs sm:btn-md join-item border-none ${
                pageNumber === page ? "bg-base-300 border-base-300" : ""
              }`}
              key={pageNumber}
              onClick={() => {
                handlePageChange(pageNumber);
              }}
            >
              {pageNumber}
            </button>
          );
        })}
        <button
          className="join-item btn btn-xs sm:btn-md"
          onClick={() => {
            let nextPage = page + 1;
            //if NextPage is greater than last page
            if (nextPage > pageCount) nextPage = 1;
            handlePageChange(nextPage);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PaginationContainer;


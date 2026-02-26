import { useLoaderData, useLocation, useNavigate } from "react-router-dom";

const ComplexPaginationContainer = () => {
  const { meta } = useLoaderData();
  // console.log(meta.pagination)
  // const {page:1, pageSize:10, pageCount:735, total:7244}= meta.paginaion
  const { page, pageCount, pageSize, total } = meta.pagination;
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const handlePageChange = (pageNumber) => {
    // console.log(pageNumber);
    let searchParams = new URLSearchParams(search);
    console.log(searchParams);//`1 `
    //  //{size:6}
    searchParams.set("page", pageNumber);
    navigate(`${pathname}?${searchParams.toString()}`);
  };
  const addPageButton= ({pageNumber, activeClass})=>{
    return      <button
    className={`btn btn-xs sm:btn-md join-item border-none ${
      activeClass ? "bg-base-300 border-base-300" : ""
    }`}
    key={pageNumber}
    onClick={() => {
      handlePageChange(pageNumber);
    }}
  >
    {pageNumber}
  </button>
  }
  const renderPageButtons=()=>{
    const pageButtons=[]
    //first button
    pageButtons.push(addPageButton({pageNumber:1, activeClass:page === 1}))
    
    //dots
    if(page > 2){
      pageButtons.push(<button className="join-item btn btn-xs sm:btn-md" key="dots-1">...</button>)
    }
  
    //active/current page 
    if(page !== 1 && page !== pageCount){
      pageButtons.push(addPageButton({pageNumber :page, activeClass:true}))
    }
  
    //dots 
    if(page < pageCount -1){
      pageButtons.push(<button className="join-item btn btn-xs sm:btn-md" key="dots-2">...</button>)
    }
  
    //last button
     pageButtons.push(addPageButton({pageNumber:pageCount, activeClass:page === pageCount}))
     return pageButtons
   }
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
        {renderPageButtons()}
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

export default ComplexPaginationContainer;





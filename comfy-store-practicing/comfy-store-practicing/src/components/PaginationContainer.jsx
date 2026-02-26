import { useLoaderData, useLocation , useNavigate} from "react-router-dom"

const PaginationContainer=()=>{
  const {data, meta}=useLoaderData()
//   const{page:1, pageCount:3, pageSize:10, total:22}=meta.pagination;
const {page, pageCount, pageSize, total}= meta.pagination;
const{pathname, search}=useLocation()
const navigate= useNavigate()
const pages= Array.from({length:pageCount}, (_, index)=>{
    return index+1
})

const handlePageChange=(pageNumber)=>{
    console.log(pageNumber)
    const searchParams= new URLSearchParams(search)
    searchParams.set("page", pageNumber)
    navigate(`${pathname}?${searchParams}`)
}
    return (
        <div className=" flex items-center justify-end m-24">
        <button className="btn btn-sm sm:btn-md" onClick={()=>{
            let prevPage=page-1
            if(prevPage<1)prevPage=pageCount 
            handlePageChange(prevPage)
        }}>Prev</button>
        {pages.map((pageNumber)=>{
            return <button key={pageNumber} className={`btn btn-sm sm:btn-md ${pageNumber === page && "bg-base-300 border-base-300"}`} onClick={()=>handlePageChange(pageNumber)}>{pageNumber}</button>
        })}
        <button className="btn btn-sm sm:btn-md" onClick={()=>{
            let nextPage= page+1
            if(nextPage>pageCount) nextPage=1
            handlePageChange(nextPage)
        }}>Next</button>
        </div>
    )
}
export default PaginationContainer
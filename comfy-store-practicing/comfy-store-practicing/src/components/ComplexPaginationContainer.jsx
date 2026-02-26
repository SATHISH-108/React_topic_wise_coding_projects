import { useLoaderData, useLocation , useNavigate} from "react-router-dom"
const ComplexPaginationContainer=()=>{
    const {meta}= useLoaderData()
    //   const {page:1, pageSize:10, pageCount:735, total:7244}= meta.pagination
    const {page, pageSize, pageCount, total}=meta.pagination;
    const {pathname, search}=useLocation()
    const navigate=useNavigate()

    const handlePageChange=(pageNumber)=>{
        const searchParams= new URLSearchParams(search)
        searchParams.set("page", pageNumber)
        navigate(`${pathname}?${searchParams}`)
    }
    const addPageButtons=({pageNumber, activeClass})=>{
        return <button className={`btn btn-sm sm:btn-md ${activeClass && "bg-base-300 border-base-300"}`} onClick={()=>handlePageChange(pageNumber)}>{pageNumber}</button>
    }
    const renderPageButtons=()=>{
        const pageButtons=[]
        //firstButton
        pageButtons.push(addPageButtons({pageNumber:1, activeClass:page === 1}))
        //dots
        if(page>2){
            pageButtons.push(<button key="dots-1" className="btn btn-sm sm:btn-md">...</button>)
        }
        //current /active page
        if(page !== 1 && page !== pageCount){
            pageButtons.push(addPageButtons({pageNumber:page, activeClass:true}))
        }
        //dots 
        if(page<pageCount-1){
            pageButtons.push(<button className="btn btn-sm sm:btn-md" key="dots-2">...</button>)
        }
        //last Button
        pageButtons.push(addPageButtons({pageNumber:pageCount, activeClass:pageCount=== page}))
        return pageButtons;
    }
    return (
        <div className=" flex items-center justify-end gap-x-1 m-24">
            <button className="btn btn-sm sm:btn-md" 
            onClick={()=>{
                let prevPage=page-1
                if(prevPage < 1)prevPage=pageCount
                handlePageChange(prevPage)
            }}>Prev</button>
            {renderPageButtons()}
            <button className="btn btn-sm sm:btn-md" 
             onClick={()=>{
                let nextPage= page+1
                if(nextPage>pageCount) nextPage=1
                handlePageChange(nextPage)
            }}>Next</button>
        </div>
    )
}
export default ComplexPaginationContainer
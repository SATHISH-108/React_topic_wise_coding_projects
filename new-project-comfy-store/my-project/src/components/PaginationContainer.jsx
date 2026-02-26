import { useLocation , useLoaderData, useNavigate} from "react-router-dom"
const PaginationContainer = () => {
    const { meta, params, products } = useLoaderData()
    // const {page:1, pageSize:10, pageCount:3, total:22}= meta.pagination
    const { page, pageSize, pageCount, total } = meta.pagination
    const pages = Array.from({ length: pageCount }, (_, index) => {
        return index + 1
    })
    const navigate=useNavigate()
    const {pathname, search}= useLocation()
    const handlePageChange = (pageNumber) => {
        const searchParams= new URLSearchParams(search)
        console.log(searchParams) //{size:1}
        searchParams.set("page", pageNumber)
        navigate(`${pathname}?${searchParams}`) // addedd in browser url

    }
    return (
        <div className="mt-6 mb-24 mr-24 flex items-center justify-end">
            <button className="btn btn-sm sm:btn-md" onClick={() => {
                let prevPage = page - 1
                if (prevPage < 1) prevPage = pageCount
                handlePageChange(prevPage)
            }}>Prev</button>
            {pages.map((pageNumber) => {
                return <button key={pageNumber} className={`btn btn-sm sm:btn-md ${pageNumber === page && "bg-base-300 border-base-300" }`} onClick={() => handlePageChange(pageNumber)}>{pageNumber}</button>
            })}
            <button className="btn btn-sm sm:btn-md"
                onClick={() => {
                    let nextPage = page + 1
                    if (nextPage > pageCount) nextPage = 1
                    handlePageChange(nextPage)
                }}
            >Next</button>
        </div>
    )
}
export default PaginationContainer
import { useState, useEffect } from "react"
import "./ManualPagination.css"
const url = "https://jsonplaceholder.typicode.com/posts";
const ManualPagination = () => {
    const [items, setItems] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10;
    const totalPages = items.length / itemsPerPage
    console.log(`totalPages ${totalPages}`) // 100/10 = 10;
    console.log(`currentPage ${currentPage}`)
    const indexOfLastPage = currentPage * totalPages
    const indexOfFirstPage = indexOfLastPage - totalPages
    const currentItems = items.slice(indexOfFirstPage, indexOfLastPage)
    // console.log(currentItems)
    const getPages = async (url) => {
        try {
            let response = await fetch(url)
            let data = await response.json()
            setItems(data)
        }
        catch (error) {
            console.log(error)
        }

    }
    useEffect(() => {
        getPages(url)
    }, [])

    const renderPageButtons = () => {
        return Array.from({ length: totalPages }, (_, index) => {
            let pageNumber = index + 1
            return <button key={pageNumber} className={`pagination-button ${currentPage === pageNumber && "active-button"}`} onClick={() => setCurrentPage(pageNumber)}>{pageNumber}</button>
        })
    }
    const handlePrevPage = () => {
        //My Code Previous working
        let prevPage = currentPage - 1
        if (prevPage < 1) prevPage = totalPages
        setCurrentPage(prevPage)

        //Method-2
        // setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));

        // Method-3
        // setCurrentPage((prev) => Math.max(prev - 1, 1))
    }
    const handleNextPage = () => {
        //My Code Next working
        let nextPage = currentPage + 1
        if (nextPage > totalPages) nextPage = 1
        setCurrentPage(nextPage)
        //Method-2
        //setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));

        // Method-3
        // setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));
    }
    return (
        <div>
            {currentItems.map((item) => {
                const { userId, id, title, body } = item;
                return (
                    <div key={id} className="list-item">
                        <p>{id}</p>
                        <p style={{ width: "500px" }}>{`TITLE : ${title}`}</p>
                        <p style={{ width: "700px" }}>{`BODY : ${body}`}</p>
                    </div>
                )
            })}
            <div className="footer-buttons-container">
                <button onClick={handlePrevPage} className="pagination-button">Prev</button>
                {renderPageButtons()}
                <button onClick={handleNextPage} className="pagination-button">Next</button>
            </div>
        </div>
    )
}
export default ManualPagination
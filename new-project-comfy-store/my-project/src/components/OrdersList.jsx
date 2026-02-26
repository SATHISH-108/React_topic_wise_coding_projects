//npm i dayjs
import { useLoaderData } from "react-router-dom"
import advancedFormat from 'dayjs/plugin/advancedFormat' 
import day from "dayjs"
day.extend(advancedFormat)
const OrdersList = () => {
    const { data, meta } = useLoaderData()
    // {page:1, pagesize:10, pageCount:1, total:7}
    //{page:1, pageSize:10, pageCount:759, total:7587}
    const { page, pageSize, pageCount, total , createdAt} = meta.pagination
    return (
        <div>
            <h1 className="capitalize">Total orders : {pageCount}</h1>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Address</th>
                        <th>Product</th>
                        <th>Cost</th>
                        <th className="hidden lg:block">Date</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => {
                        const { id } = item.id;
                        const { address, createdAt, name, numItemsInCart, orderTotal, } = item.attributes
                        const date= day(createdAt).format("hh:mm a - MM Do, YYYY")
                        return (
                            <tr key={id}>
                                <td>{name}</td>
                                <td>{address}</td>
                                <td>{numItemsInCart}</td>
                                <td>{orderTotal}</td>
                                <td className="hidden lg:block">{date}</td>
                            </tr>
                        )

                    })}
                </tbody>
            </table>
        </div>
    )
}
export default OrdersList
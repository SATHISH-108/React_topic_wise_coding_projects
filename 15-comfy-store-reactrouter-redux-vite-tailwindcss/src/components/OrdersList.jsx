//npm install dayjs --save (you can find it in npm by using dayjs)
//dayjs().startOf('month').add(1, 'day').set('year', 2018).format('YYYY-MM-DD HH:mm:ss');


// =>Table 
// <thead> => table heading
 //tr =>table row 
 //  //th =>table heading
//  <tbody> table body
//td =>table data

import { useLoaderData } from "react-router-dom"
import day from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat';
day.extend(advancedFormat);

const OrdersList=()=>{
    // console.log(useLoaderData())
const {orders, meta}= useLoaderData()
    return (
        <div className="mt-8">
              <h4 className="mb-4 capitalize">total orders : {meta.pagination.total}</h4>
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Address</th>
                            <th>Product</th>
                            <th>Cost</th>
                            <th className="hidden sm:block">Date</th>
                        </tr>
                    </thead>
                    <tbody>
              {orders.map((order)=>{
                const id= order.id;
                const {address, createdAt,name, numItemsInCart, orderTotal,  }=order.attributes
                const date= day(createdAt).format("hh:mm a - MM Do, YYYY")
                //or
                // const date= day(createdAt).format('YYYY-MM-DD HH:mm:ss');
                //hours minutes am/pm Month Day Year
                return (
                    <tr key={id}>
                    <td>{name}</td>
                    <td>{address}</td>
                    <td>{numItemsInCart}</td>
                    <td>{orderTotal}</td>
                    <td className="hidden sm:block">{date}</td>
                        </tr>
                )
              })}
                </tbody>
              </table>
               </div>
        </div>
    )
  
    
}
export default OrdersList
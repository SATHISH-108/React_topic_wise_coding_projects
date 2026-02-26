import { redirect } from "react-router-dom"
import { SectionTitle } from "../components/index"
import { customFetch } from "../Utilies/index"
import { OrdersList, ComplexPaginationContainer } from "../components/index"
export const loader = (store) => async ({ request }) => {
    const {user}=store.getState().user

    if(!user){
        return redirect("/login")
    }

    let params = Object.fromEntries([...new URL(request.url).searchParams.entries()])
    try {
        let response = await customFetch.get("/orders", {
            params, headers: {
                Authorization: `Bearer ${user.token}`
            }
        })
        return{data:response.data.data, meta:response.data.meta}
    }
    catch (error) {
        if(error.status === 400){
            const errorMessage = error.response.data.error.message || "please double check your credientials"
            toast.error(errorMessage)
        }
        else if(error.status === 401 || 403){
            const errorMessage = error.response.data.error.message || "please double check your credientials"
            toast.error(errorMessage)
            return redirect("/login")
        }

    }
}
const Orders = () => {
    return (
        <div>
            <SectionTitle text="Your Orders" />
            <OrdersList />
            <ComplexPaginationContainer />
        </div>
    )
}
export default Orders;
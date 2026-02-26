import { Form , redirect} from "react-router-dom"
import { FormInput } from "./index"
import { toast } from "react-toastify"
import {clearCart} from "../Features/CartSlice"
import { formatPrice, customFetch } from "../Utilies/index"
export const action = (store) => async ({ request }) => {
    const formData = await request.formData()
    const { name, address } = Object.fromEntries(formData)
    const { cartItems, numItemsInCart, orderTotal } = store.getState().cart
    const user = store.getState().user.user
    const { id, username, email , token} = user;
    const info = {
        cartItems,
        numItemsInCart,
        orderTotal: formatPrice(orderTotal),
        chargeTotal: orderTotal,
        name,
        address
    }
    try {
        let response = await customFetch.post("/orders", { data: info }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        store.dispatch(clearCart())
        return redirect("/orders")
    }
    catch (error) {
        if (error.status === 400) {
            const errorMessage = error.response.data.error.message || "went wrong with checkout"
            toast.error(errorMessage)
        }
        else if (error.status === 401 || 403) {
            const errorMessage = error.response.data.error.message || "went wrong with checkout"
            toast.error(errorMessage)
            return redirect("/login")
        }

    }
}
const CheckoutForm = () => {
    return (
        <Form method="POST">
            <FormInput type="text" label="Username" name="name" placeholder="Enter Name" />
            <FormInput type="text" label="Address" name="address" placeholder="Enter Address" />
            <button type="submit" className="btn btn-primary mt-4 mb-4">place your order </button>
        </Form>
    )
}
export default CheckoutForm

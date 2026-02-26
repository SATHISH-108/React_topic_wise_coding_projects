import { useLoaderData, useRouteError } from "react-router-dom"

const ErrorElement=()=>{
    console.log(useRouteError())

    const error= useRouteError()
    const {message}= error;
    return (
        <div>
            <p>Error Element page</p>
            <h1>There was an error ...</h1>
        <p>{message}</p>
        </div>
    )
}
export default ErrorElement
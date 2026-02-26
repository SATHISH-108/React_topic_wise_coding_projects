import { useRouteError } from "react-router-dom"
const ErrorElement=()=>{
    const {message}=useRouteError()
    return (
        <center>
            Error Element Page
            <h1>{message}</h1>
            <h1>Plase check your internet connection..</h1>
        </center>
    )
}
export default ErrorElement
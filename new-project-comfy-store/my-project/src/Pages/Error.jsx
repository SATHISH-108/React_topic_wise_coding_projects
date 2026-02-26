
import { useRouteError, Link } from "react-router-dom";
const Error=()=>{
    const error= useRouteError()
    console.log(useRouteError())
    if(error.status === 404){
        return (
            <div>
                <p>Error Page</p>
                <h1>404</h1>
                <h1>Page Not found</h1>
                <h1>{error.statusText}</h1>
                <Link to="/" className="capitalize link link-primary">back to home</Link>
            </div>
        )
    }
    return (
        <div>
            <p>something went wrong...</p>
        </div>
    )
}
export default Error;
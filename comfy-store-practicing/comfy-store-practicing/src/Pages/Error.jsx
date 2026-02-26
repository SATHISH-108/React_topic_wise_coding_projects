import { useRouteError, Link } from "react-router-dom"
const Error=()=>{
    const error= useRouteError()
    if(error.status === 404){
        return (
            <center>
                <h1>404</h1>
                <h1>Page Not Found</h1>
                <h1>{error.data}</h1>
                <Link t0="/" className="link link-primary">Back to home</Link>
            </center>
        )
    }
    return (
        <div>
            <h1>Something went wrong...</h1>
        </div>
    )
}
export default Error
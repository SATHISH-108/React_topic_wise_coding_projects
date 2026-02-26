import { useSelector , useDispatch} from "react-redux"
import { logoutUser } from "../Features/User/UserSlice"
const Headers=()=>{
     const user= useSelector((state)=>state.user.user)
    const dispatch= useDispatch()
    if(user){
    return (
        <div className=" flex items-center justify-end pr-32 bg-blue-200 pb-2 pt-2">
            <p className="mr-10">Hello, {user.username}</p>
            <button className="btn btn-primary btn-sm" onClick={()=>dispatch(logoutUser())}>Logout</button>
        </div>
    )
}
}

export default Headers
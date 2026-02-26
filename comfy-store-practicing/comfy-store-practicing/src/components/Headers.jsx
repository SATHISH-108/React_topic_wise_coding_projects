import { useSelector } from "react-redux"
import { logoutUser } from "../Features/UserSlice"
import { useDispatch } from "react-redux"
import {Link} from "react-router-dom"
const Headers = () => {
    const { user } = useSelector((state) => state.user)
    // const {username, email, id}=user;
    const dispatch = useDispatch()
        return (
            <div className="flex items-center justify-end  pr-24  p-2 bg-blue-500">
                {user ? 
                <div className="flex items-center justify-end  ">
                    <h1 className="mr-9 text-white capitalize">Hello {user.username}</h1>
                    <button className="btn btn-primary btn-sm" onClick={() => dispatch(logoutUser())}>Logout</button>
                </div> : 
                <div className="flex items-center justify-center gap-x-6">
                    <Link to="/login" className="link link-hover sm:text-sm">
                        Sign in / Guest
                    </Link>
                    <Link to="/register" className="link link-hover sm:text-sm">
                        Create Account
                    </Link>
                </div>
    }
            </div>
        )
    }

export default Headers
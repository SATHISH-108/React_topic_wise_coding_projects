import {Headers, Navbar} from "../components/index"
import {Loading} from "../components/index"
import { Outlet, useNavigation } from "react-router-dom"
const HomeLayout=()=>{
    const navigation= useNavigation()
    // console.log(navigation)
    const isLoading=  navigation.state === "loading"
    return (
        <div>
            <Headers/>
            <Navbar/>
            {isLoading ? <Loading/> : <Outlet/>}
        </div>
    )
}
export default  HomeLayout
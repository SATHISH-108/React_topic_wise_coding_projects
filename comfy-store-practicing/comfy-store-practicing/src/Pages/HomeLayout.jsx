import { Outlet } from "react-router-dom"
import { useNavigation } from "react-router-dom"
import { Loading , Navbar, Headers} from "../components/index"
const HomeLayout = () => {
    const navigation = useNavigation()
    const isLoading = navigation.state === "loading"
    return (
        <div>
            <Headers/>
            <Navbar/>
            {isLoading ? <Loading /> :
                <Outlet />
            }
        </div>
    )
}
export default HomeLayout
import { BrowserRouter,Routes,Route, Link } from "react-router-dom"
import Home from "./home"
import Addcustomer from "./Addcustomers"
import Viewcustomer from "./Viewcustomers"
import Editcustomer from "./editcustomer"



function Mainview(){
    return(
        <>
        <BrowserRouter>
        {/* <nav>
            <Link to="/">Home</Link>
            <Link to="/addcustomer">Addcustomer</Link>
            <Link to="/viewcustomer">Viewcustomer</Link>
        </nav> */}
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/addcustomer" element={<Addcustomer/>}/>
            <Route path="/viewcustomer" element={<Viewcustomer/>}/>
            <Route path="/editcustomer" element={<Editcustomer/>}/>

        </Routes>
        </BrowserRouter>

        </>
    )
}

export default Mainview
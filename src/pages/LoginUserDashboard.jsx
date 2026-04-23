import { useNavigate } from "react-router-dom";
import "./UserDashboard.css";

function LoginUserDashboard(){

const navigate = useNavigate();

const logout = ()=>{

localStorage.removeItem("userToken");

navigate("/login");

}

return(

<div className="customer-page">

<h1>Customer Dashboard</h1>

<p>Welcome to RAWAT Transport Services</p>

<div className="customer-buttons">

<button onClick={()=>navigate("/hubs")}>
{/* <button onClick={()=>navigate("/gallery")}> */}
Hub Gallery
</button>

<button onClick={()=>navigate("/myorders")}>
{/* <button onClick={()=>navigate("/myorders")}> */}
My Orders
</button>

<button onClick={logout}>
Logout
</button>

</div>

</div>

)

}

export default LoginUserDashboard;  
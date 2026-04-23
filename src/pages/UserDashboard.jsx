import { useNavigate } from "react-router-dom";
import "./UserDashboard.css";

function UserDashboard(){

const navigate = useNavigate();

return(

<div className="customer-page">

<h1>Customer Panel</h1>

{/* <p>Please choose an option</p> */}

<div className="customer-buttons">

<button onClick={()=>navigate("/login")}>
User Login
</button>

<button onClick={()=>navigate("/register")}>
User Register
</button>

</div>

</div>

)

}

export default UserDashboard;
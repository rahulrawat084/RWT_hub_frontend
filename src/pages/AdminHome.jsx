import { Link } from "react-router-dom";
import "./AdminHome.css";

function AdminHome(){

return(

<div className="container" style={{paddingTop: '120px'}}>

<h2>Admin Panel</h2>

<div className="admin-options">

<Link to="/admin/login" className="btn btn-primary">
Admin Login
</Link>

<Link to="/admin/register" className="btn btn-secondary">
Admin Register
</Link>

</div>

</div>

)

}

export default AdminHome;
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";

function AdminDashboard(){

const [stats,setStats] = useState({
totalUser:0,
totalHub:0,
totalOrder:0,
totalSold:0,
totalRevenue:0
});

useEffect(()=>{

const fetchStats = async ()=>{

try{

// const res = await API.get("/admin/dashboard");
const res = await API.get("/admin/dashboard");
setStats(res.data);

}catch(err){
console.log(err);
}

};

fetchStats();

},[]);

return(

<div>

<h1>Admin Dashboard</h1>

<hr/>

<div style={{display:"flex",gap:"20px"}}>

<div>
<h3>Total Hubs</h3>
<p>{stats.totalHub}</p>
</div>

<div>
<h3>Total Users</h3>
<p>{stats.totalUser}</p>
</div>

<div>
<h3>Total Orders</h3>
<p>{stats.totalOrder}</p>
</div>

<div>
<h3>Total Sold Hubs</h3>
<p>{stats.totalSold}</p>
</div>

<div>
<h3>Total Revenue</h3>
<p>₹ {stats.totalRevenue}</p>
</div>

</div>

<hr/>

<ul>

<li>
<Link to="/admin/create-hub">Create Hub</Link>
</li>

<li>
<Link to="/admin/pending-users">Pending Users</Link>
</li>

<li>
<Link to="/admin/orders">Orders</Link>
</li>

</ul>

</div>

)

}

export default AdminDashboard;
import { useEffect, useState } from "react";
import API from "../api/axios";

function AdminOrder(){

const [orders,setOrders] = useState([]);

const fetchOrders = async ()=>{

try{

const res = await API.get("/all");
// const res = await API.get("/orders");

setOrders(res.data);

}catch(err){
console.log(err);
}

};

useEffect(()=>{
fetchOrders();
},[]);

return(

<div>

<h2>All Orders</h2>

<table border="1">

<thead>

<tr>

<th>User</th>
<th>Hub</th>
<th>Price</th>
<th>Payment</th>
<th>Date</th>

</tr>

</thead>

<tbody>

{orders.map((order)=>(
<tr key={order._id}>

<td>{order.user?.name}</td>

<td>{order.hub?.hubName}</td>

<td>{order.price}</td>

<td>{order.paymentStatus}</td>

<td>{new Date(order.createdAt).toLocaleDateString()}</td>

</tr>
))}

</tbody>

</table>

</div>

)

}

export default AdminOrder;
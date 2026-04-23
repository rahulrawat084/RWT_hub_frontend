// import {useEffect,useState} from "react";
// import API from "../api/axios";

// function MyOrders(){

// const [orders,setOrders] = useState([]);

// useEffect(()=>{
// getOrders();
// },[]);

// const getOrders = async()=>{

// try{

// const res = await API.get("/orders/myorders");

// setOrders(res.data);

// }catch(err){
// console.log(err);
// }

// }

// return(

// <div className="container">

// <h2>My Orders</h2>

// {orders.map((order)=>(

// <div key={order._id} className="order-card">

// <h3>{order.hub.hubName}</h3>

// <p>City: {order.hub.city}</p>

// <p>State: {order.hub.state}</p>

// <p>Price: ₹ {order.price}</p>

// <p>
// Purchased:
// {new Date(order.purchaseDate).toLocaleDateString()}
// </p>

// </div>

// ))}

// </div>

// )

// }

// export default MyOrders;


import { useEffect, useState } from "react";
import API from "../api/axios";

function MyOrders(){

const [orders,setOrders] = useState([]);

useEffect(()=>{
getOrders();
},[]);

const getOrders = async()=>{

try{

const res = await API.get("/orders/myorders");

console.log("Orders Data:", res.data); // Debug

setOrders(res.data);

}catch(err){

console.log("Order Fetch Error:", err);

}

}

return(

<div className="container">

<h2>My Orders</h2>

{orders.length === 0 ? (

<p>No Orders Found</p>

) : (

orders.map((order)=>(

<div key={order._id} className="order-card">

<h3>{order.hub?.hubName}</h3>

<p>City: {order.hub?.city}</p>

<p>State: {order.hub?.state}</p>

<p>Price: ₹ {order.price}</p>

<p>
Purchased: {new Date(order.purchaseDate).toLocaleDateString()}
</p>

</div>

))

)}

</div>

)

}

export default MyOrders;
import { useEffect,useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import "./Checkout.css";

function Checkout(){

const {id} = useParams();

const [hub,setHub] = useState(null);

useEffect(()=>{
getHub();
},[])

const getHub = async()=>{

try{

const res = await API.get(`/hubs/${id}`);

setHub(res.data);

}catch(err){
console.log(err);
}

}

// PAYMENT FUNCTION

const handlePayment = async()=>{

try{

// create razorpay order from backend

const res = await API.post(`/payment/orders/${hub.price}`,{
    hubId:id
});

const order = res.data;

const options = {

// key: "YOUR_RAZORPAY_KEY",
key:"rzp_test_8CxHBNuMQt1Qn8",

amount: order.amount,

currency: "INR",

name: "RAWAT Transport Services",

description: "Hub Purchase",

order_id: order.id,

handler: async function (response){

// await API.post("/payment/success",{
// razorpay_order_id: response.razorpay_order_id,
// razorpay_payment_id: response.razorpay_payment_id,
// razorpay_signature: response.razorpay_signature,
// hubId:id
// });

// alert("Payment Successful");

// },

   const result = await API.post("/payment/success",{
razorpay_order_id: response.razorpay_order_id,
razorpay_payment_id: response.razorpay_payment_id,
razorpay_signature: response.razorpay_signature,
hubId:id
});

alert(result.data.message);

},

theme:{
color:"#facc15"
}

};

const rzp = new window.Razorpay(options);

rzp.open();

}catch(err){
console.log(err);
}

}

if(!hub){
return <h2 className="container">Loading...</h2>
}

return(

<div className="container checkout">

<h2>Checkout</h2>

<div className="checkout-card">

<img
src={`http://localhost:5678/uploads/${hub.image}`}
alt={hub.hubName}
/>

<div className="checkout-info">

<h3>{hub.hubName}</h3>

<p>{hub.city}</p>

<p className="price">₹ {hub.price}</p>

{/* <button */}
{/* // className="btn" */}
{/* // onClick={handlePayment} */}

{/* > */}

{/* Proceed Payment </button> */}

  <button
className="btn"
onClick={handlePayment}
disabled={!hub.isAvailable}
>
{hub.isAvailable ? "Proceed Payment" : "Hub Sold"}
</button>

</div>

</div>

</div>

)

}

export default Checkout;

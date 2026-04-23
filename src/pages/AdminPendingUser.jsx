
   import { useEffect, useState } from "react";
import API from "../api/axios";

function AdminPendingUsers(){

const [users,setUsers] = useState([]);

const fetchPendingUsers = async ()=>{
try{

const res = await API.get("/admin/pending");

setUsers(res.data);

}catch(err){
console.log(err);
}
};

useEffect(()=>{
fetchPendingUsers();
},[]);


const approveUser = async(id)=>{
try{

await API.put(`/admin/approve-user/${id}`);

alert("User Approved");

fetchPendingUsers();

}catch(err){
console.log(err);
}
};

return(

<div>

<h2>Pending Users</h2>

<table border="1">

<thead>

<tr>
<th>Name</th>
<th>Email</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{users.map((user)=>(
<tr key={user._id}>

<td>{user.name}</td>
<td>{user.email}</td>

<td>

<button onClick={()=>approveUser(user._id)}>
Approve
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>

)

}

export default AdminPendingUsers;
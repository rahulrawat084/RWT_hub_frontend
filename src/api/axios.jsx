
//    import axios from "axios";

//      const API = axios.create({
//          baseURL:"http://localhost:5678/api"
//      })

//      export default API;


// import axios from "axios";

// const API = axios.create({
// baseURL:"http://localhost:5678/api"
// });

// API.interceptors.request.use((req)=>{

// const adminToken = localStorage.getItem("adminToken");

// if(adminToken){
// req.headers.Authorization = `Bearer ${adminToken}`;
// }

// return req;

// });

// export default API;

import axios from "axios";

const API = axios.create({
baseURL:"http://localhost:5678/api"
});

API.interceptors.request.use((req)=>{

const token = localStorage.getItem("adminToken");

if(token){
req.headers.Authorization = `Bearer ${token}`;
}

return req;

});

export default API;
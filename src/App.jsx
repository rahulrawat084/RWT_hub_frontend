// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// import HubGallery from "./pages/HubGellary";
// import HubDetails from "./pages/HubDetails";
// import Checkout from "./pages/Checkout";
// import MyOrders from "./pages/MyOrder";

// import AdminHome from "./pages/AdminHome";
// import AdminLogin from "./pages/AdminLogin";
// import AdminRegister from "./pages/AdminRegister";
// import AdminDashboard from "./pages/AdminDashboard";
// import AdminCreateHub from "./pages/AdminCreateHub";
// import AdminPendingUsers from "./pages/AdminPendingUser";
// import AdminOrder from "./pages/AdminOrder";

// import UserDashboard from "./pages/UserDashboard";
// import UserRegister from "./pages/UserRegister";
// import UserLogin from "./pages/UserLogin";
// import LoginUserDashboard from "./pages/LoginUserDashboard";

// import Home from "./pages/Home";
// import Contact from "./pages/Contact";
// import About from "./pages/About";

// function App() {

// return (

// <BrowserRouter>

// {/* Main Layout Wrapper */}

// <div className="flex flex-col min-h-screen bg-yellow-500">

// <Navbar />

// {/* Page Content */}

// <main className="mt-16 flex-grow"><Routes>

// <Route path="/" element={<Home/>}/>

// <Route path="/about" element={<About/>}/>
// <Route path="/contact" element={<Contact/>}/>

// <Route path="/login" element={<UserLogin/>}/>
// <Route path="/register" element={<UserRegister/>}/>

// <Route path="/dashboard" element={<LoginUserDashboard/>}/>
// <Route path="/customer" element={<UserDashboard/>}/>

// {/* Hub Routes */}

// <Route path="/gallery" element={<HubGallery/>}/>
// <Route path="/hubs" element={<HubGallery/>}/>

// <Route path="/hub/:id" element={<HubDetails/>}/>
// <Route path="/checkout/:id" element={<Checkout/>}/>

// {/* Order Routes */}

// <Route path="/orders" element={<MyOrders/>}/>
// <Route path="/myorders" element={<MyOrders/>}/>

// {/* Admin Routes */}

// <Route path="/admin" element={<AdminHome/>}/>
// <Route path="/admin/register" element={<AdminRegister/>}/>
// <Route path="/admin/login" element={<AdminLogin/>}/>
// <Route path="/admin/dashboard" element={<AdminDashboard/>}/>
// <Route path="/admin/create-hub" element={<AdminCreateHub/>}/>
// <Route path="/admin/pending-users" element={<AdminPendingUsers/>}/>
// <Route path="/admin/all" element={<AdminOrder/>}/>

// </Routes>

// </main>

// {/* Footer */}

// <Footer />

// </div>

// </BrowserRouter>

// )

// }

// export default App;





import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";

import HubGallery from "./pages/HubGellary";
import HubDetails from "./pages/HubDetails";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrder";

import AdminHome from "./pages/AdminHome";
import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminDashboard from "./pages/AdminDashboard";
import AdminCreateHub from "./pages/AdminCreateHub";
import AdminPendingUsers from "./pages/AdminPendingUser";
import AdminOrder from "./pages/AdminOrder";

import UserDashboard from "./pages/UserDashboard";
import UserRegister from "./pages/UserRegister";
import UserLogin from "./pages/UserLogin";
import LoginUserDashboard from "./pages/LoginUserDashboard";

import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";

function App() {

return (

<BrowserRouter>

<Routes>

<Route path="/" element={<Layout />}>

<Route index element={<Home />} />

<Route path="about" element={<About />} />
<Route path="contact" element={<Contact />} />

<Route path="login" element={<UserLogin />} />
<Route path="register" element={<UserRegister />} />

<Route path="dashboard" element={<LoginUserDashboard />} />
<Route path="customer" element={<UserDashboard />} />

<Route path="gallery" element={<HubGallery />} />
<Route path="hubs" element={<HubGallery />} />

<Route path="hub/:id" element={<HubDetails />} />
<Route path="checkout/:id" element={<Checkout />} />

<Route path="orders" element={<MyOrders />} />
<Route path="myorders" element={<MyOrders />} />

<Route path="admin" element={<AdminHome />} />
<Route path="admin/register" element={<AdminRegister />} />
<Route path="admin/login" element={<AdminLogin />} />
<Route path="admin/dashboard" element={<AdminDashboard />} />
<Route path="admin/create-hub" element={<AdminCreateHub />} />
<Route path="admin/pending-users" element={<AdminPendingUsers />} />
<Route path="admin/all" element={<AdminOrder />} />

</Route>

</Routes>

</BrowserRouter>

)

}

export default App;
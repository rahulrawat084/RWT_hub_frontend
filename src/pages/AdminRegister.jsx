import { useState } from "react";
import API from "../api/axios";
import "../styles/Forms.css";

function AdminRegister(){
  const [form,setForm] = useState({
    name:"",
    email:"",
    mobile:"",
    password:""
  });

  const [image,setImage] = useState(null);

  const handleChange = (e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const handleSubmit = async(e)=>{
    e.preventDefault();

    try{
      const formData = new FormData();
      formData.append("name",form.name);
      formData.append("email",form.email);
      formData.append("mobile",form.mobile);
      formData.append("password",form.password);

      if(image){
        formData.append("image",image);
      }

      await API.post("/auth/register",formData);
      alert("Admin Registered Successfully");
    } catch(err) {
      console.log(err);
      alert("Registration Failed");
    }
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <div className="form-card">
          <h2 className="form-title">Admin Registration</h2>

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                className="form-input"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                className="form-input"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="mobile" className="form-label">
                Mobile
              </label>
              <input
                type="number"
                id="mobile"
                name="mobile"
                placeholder="Enter your mobile number"
                className="form-input"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                className="form-input"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="image" className="form-label">
                Profile Image
              </label>
              <input
                type="file"
                id="image"
                className="form-input"
                onChange={(e)=>setImage(e.target.files[0])}
                accept="image/*"
              />
            </div>

            <button type="submit" className="btn btn-primary form-btn">
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminRegister;
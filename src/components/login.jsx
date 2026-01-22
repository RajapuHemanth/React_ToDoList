
import React, { useState } from "react";
import { Navigate, useNavigate,Link } from "react-router-dom";
import './login.css'
function Login() {
  const navigate=useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleForm=(event)=>{
        event.preventDefault();
        let fetchData=async()=>{
        try {
           let getUser=await fetch(`http://localhost:3001/users?email=${email}`);
           let jsonRes=await getUser.json();
           if(jsonRes.length==0){
            alert("Invalid Credentials")
           }else{
            if(jsonRes[0].password==password){
                localStorage.setItem("user_details",JSON.stringify(jsonRes[0]))
                navigate("/")
            }else{
                alert("Invalid Credentials")
            }
           }
        } catch (error) {
            console.log(error);
        }
    }
    fetchData()
    }
    
  return (
  <div className="login-page">
    <form onSubmit={handleForm} className="login-form">
      <label>Email:</label>
      <input
        type="email"
        placeholder="Enter your email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <label>Password:</label>
      <input
        type="password"
        placeholder="Enter your password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
      <p>Create account?<Link to="/Register">Register</Link></p>
    </form>
  </div>
);

}

export default Login

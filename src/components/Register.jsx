import React, { useState } from "react";
import { Navigate, useNavigate, Link } from "react-router-dom";
import "./register.css";
function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleForm = (event) => {
    event.preventDefault();
    const new_user = { username, email, password };
    const addnewuser = async () => {
      try {
        let check_user = await fetch(
          `http://localhost:3001/users?email=${new_user.email}`,
        );
        let jsonRes = await check_user.json();
        if (jsonRes.length == 0) {
          let response = await fetch("http://localhost:3001/users", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(new_user),
          });
          if (response.status == 201) {
            navigate("/Login");
          }
        } else {
          alert("User already exist..Try with new email");
        }
      } catch (error) {
        console.log(error);
      }
    };
    addnewuser();
  };
  return (
    <div className="register-page">
      <form action="" className="register-form" onSubmit={handleForm}>
        <label htmlFor="">Username:</label>
        <input
          type="text"
          placeholder="Enter your name"
          onChange={(event) => setUsername(event.target.value)}
        />
        <label htmlFor="">Email:</label>
        <input
          type="email"
          placeholder="Enter your email"
          onChange={(event) => setEmail(event.target.value)}
        />
        <label htmlFor="">Password:</label>
        <input
          type="password"
          placeholder="Enter your password"
          onChange={(event) => setPassword(event.target.value)}
        />
        <button type="submit">Register</button>
        <p>Already have an account? <Link to="/Login">Login</Link></p>
      </form>
    </div>
  );
}

export default Register;

import React, { useState } from "react";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    // Validation
    if (email === "" || password === "") {
      setError("All fields are required!");
      return;
    }

    // Success
    setError("");
    alert("Login Successful");

    console.log(email, password);
  };

  return (
    <div>

      <h1>Login Form</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Login
        </button>

      </form>

      {/* Error Message */}
      <p style={{ color: "red" }}>
        {error}
      </p>

    </div>
  );
};

export default Login;

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

  console.log("Username:", username);
  console.log("Password:", password);

  if (username === "admin" && password === "1234") {

      localStorage.setItem("login", "true");

     alert("Login Success");

     navigate("/home");

  } else {

    alert("Invalid Username or Password");
  }
};

  return (
    <div className="login-page">

      <h1>Login</h1>

      <input
        type="text"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>
  );
}

export default Login;
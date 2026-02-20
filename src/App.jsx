import React, { useState } from "react";
import "./App.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isAgree, setIsAgree] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!isAgree) {
      toast.warning("You must agree to the terms!");
      return;
    }

    if (username === "rustam" && password === "1234") {
      toast.success("You have successfully logged in");
    } else {
      toast.error("Username or password is incorrect");
    }

    setIsAgree(false)
    setPassword("")
    setUsername("")
  };

  return (
    <div className="form-wrapper">
      <form className="form-container" onSubmit={handleLogin}>
        <h2 className="form-title">Login</h2>

        <input
          type="text"
          placeholder="Username"
          className="form-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="form-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="checkbox-container">
          <input
            type="checkbox"
            id="terms"
            checked={isAgree}
            onChange={(e) => setIsAgree(e.target.checked)}
          />
          <label htmlFor="terms">
            I agree to the Terms and Conditions
          </label>
        </div>

        <button type="submit" className="form-button">
          Sign In
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default App;